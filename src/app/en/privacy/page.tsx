import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy notice",
  description: "How PhaseTide handles website inquiries and how to contact us.",
  robots: { index: false, follow: true },
};

export default function Privacy() {
  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-7 px-6 py-20">
      <Link href="/en" className="text-sm text-primary">
        ← Back to PhaseTide
      </Link>
      <h1 className="text-4xl font-semibold">Privacy notice</h1>
      <p className="leading-8">
        When you submit an inquiry, PhaseTide (
        <span lang="zh-CN">{site.company}</span>) uses your name, email, company
        and project details to respond and discuss a potential collaboration.
      </p>
      <h2 className="text-xl font-semibold">How we handle your information</h2>
      <p className="leading-8 text-muted-foreground">
        Your inquiry is sent through Bark to the device used to handle
        inquiries. This website does not keep a copy. We use your details only
        to respond and follow up, and we will not add you to a marketing list
        without your permission. Please do not include passwords, keys or other
        sensitive information.
      </p>
      <h2 className="text-xl font-semibold">Contact us</h2>
      <p className="leading-8 text-muted-foreground">
        To access, correct or delete the information you submitted, or to
        withdraw your consent to be contacted, email{" "}
        <a className="text-primary underline" href={`mailto:${site.email}`}>
          {site.email}
        </a>
        .
      </p>
    </main>
  );
}
