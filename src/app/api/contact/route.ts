import { NextRequest, NextResponse } from "next/server";
import { notifyLead } from "@/lib/bark";
import { validateLead } from "@/lib/contact";
import { site } from "@/lib/site";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  // Next's internal URL may use localhost behind a reverse proxy. Compare
  // against the incoming Host, which also supports Vercel preview domains.
  let sameOrigin = false;
  try {
    const parsed = new URL(origin || "");
    sameOrigin =
      ["http:", "https:"].includes(parsed.protocol) &&
      parsed.host === request.headers.get("host");
  } catch {
    /* Invalid or absent Origin is rejected below. */
  }
  if (!sameOrigin)
    return NextResponse.json(
      { message: "请求来源无效，请刷新页面后重试。" },
      { status: 403 },
    );
  if (!request.headers.get("content-type")?.includes("application/json"))
    return NextResponse.json({ message: "请求格式无效。" }, { status: 415 });

  // Bound the stream itself, rather than trusting Content-Length.
  const reader = request.body?.getReader();
  if (!reader)
    return NextResponse.json({ message: "请填写需求。" }, { status: 400 });
  let size = 0;
  const chunks: Uint8Array[] = [];
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > 24000) {
      await reader.cancel();
      return NextResponse.json(
        { message: "内容过长，请精简后重试。" },
        { status: 413 },
      );
    }
    chunks.push(value);
  }

  let raw: unknown;
  try {
    raw = JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    return NextResponse.json({ message: "请求格式无效。" }, { status: 400 });
  }

  const { data, errors } = validateLead(raw);
  if (!data)
    return NextResponse.json(
      { message: "请检查表单内容。", errors },
      { status: 422 },
    );
  if (data.website)
    return NextResponse.json(
      { message: "提交未完成，请通过邮件联系。" },
      { status: 400 },
    );

  const barkUrl = process.env.BARK_PUSH_URL?.trim();
  if (!barkUrl)
    return NextResponse.json(
      {
        message: `在线表单暂未开通，您的信息尚未发送。请直接发送邮件至 ${site.email}。`,
      },
      { status: 503 },
    );

  try {
    await notifyLead(barkUrl, data);
  } catch {
    return NextResponse.json(
      {
        message: `暂时无法发送，您填写的内容已保留在页面。请稍后重试，或直接发送邮件至 ${site.email}。`,
      },
      { status: 502 },
    );
  }

  return NextResponse.json({
    message: "需求已发送。我们会通过您留下的邮箱与您联系。",
  });
}
