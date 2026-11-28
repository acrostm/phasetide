import { randomUUID } from "node:crypto";
import type { Lead } from "./contact";

export async function notifyLead(pushUrl: string, lead: Lead) {
  const endpoint = new URL(pushUrl);
  const path = endpoint.pathname.replace(/\/+$/, "");
  const separator = path.lastIndexOf("/");
  const deviceKey = path.slice(separator + 1);
  if (
    endpoint.protocol !== "https:" ||
    endpoint.username ||
    endpoint.password ||
    !/^[A-Za-z0-9_-]+$/.test(deviceKey)
  ) {
    throw new Error("Invalid Bark configuration");
  }
  endpoint.pathname = `${path.slice(0, separator)}/push`;
  endpoint.search = "";
  endpoint.hash = "";

  const body = [
    `姓名：${lead.name}`,
    `邮箱：${lead.email}`,
    `公司：${lead.company || "未填写"}`,
    `服务：${lead.service}`,
    "",
    lead.message,
  ].join("\n");

  // APNs limits the full JSON payload to 4 KB. Leave room for Bark metadata.
  const parts: string[] = [];
  let part = "";
  let bytes = 0;
  for (const character of body) {
    const size = Buffer.byteLength(JSON.stringify(character)) - 2;
    if (bytes + size > 2500) {
      parts.push(part);
      part = "";
      bytes = 0;
    }
    part += character;
    bytes += size;
  }
  parts.push(part);

  const reference = parts.length > 1 ? randomUUID().slice(0, 8) : "";
  const signal = AbortSignal.timeout(10000);
  for (const [index, content] of parts.entries()) {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        device_key: deviceKey,
        title: "PhaseTide · 官网咨询",
        subtitle: reference
          ? `${index + 1}/${parts.length} · ${reference}`
          : undefined,
        group: "PhaseTide 官网咨询",
        body: content,
      }),
      redirect: "error",
      signal,
    });
    if (!response.ok || (await response.json()).code !== 200) {
      throw new Error("Bark rejected the notification");
    }
  }
}
