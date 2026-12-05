"use client";
import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowUpRight, CircleCheck, Info, LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select";
import {
  Field,
  FieldLabel,
  FieldGroup,
  FieldError,
  FieldDescription,
} from "@/components/ui/field";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { Checkbox } from "@/components/ui/checkbox";
import type { SiteLocale } from "@/lib/locales";
import { serviceOptions, site } from "@/lib/site";
import {
  contactValidationErrors,
  validateLead,
  type FieldErrors,
} from "@/lib/contact";

const formCopy = {
  "zh-CN": {
    label: "项目咨询表单",
    name: "姓名",
    namePlaceholder: "如何称呼您",
    email: "工作邮箱",
    company: "公司",
    optional: "（选填）",
    companyPlaceholder: "您的公司或团队名称",
    service: "感兴趣的服务",
    servicePlaceholder: "请选择一个方向",
    message: "项目需求",
    messagePlaceholder:
      "您希望解决什么问题？可以聊聊项目目标、当前进展或预期时间。",
    messageDescription: "10–3000 字，无需准备完整的需求文档。",
    consent: "我同意 PhaseTide 就此需求与我联系，并已阅读",
    privacy: "隐私说明",
    punctuation: "。",
    submitting: "正在发送…",
    submit: "提交需求",
    sent: "感谢您的信任",
    failed: "尚未发送",
    networkError: `网络暂时不可用，您的内容已保留。请重试，或发送邮件至 ${site.email}。`,
  },
  en: {
    label: "Project inquiry form",
    name: "Name",
    namePlaceholder: "Your name",
    email: "Work email",
    company: "Company",
    optional: "(optional)",
    companyPlaceholder: "Your company or team",
    service: "Service of interest",
    servicePlaceholder: "Select a service",
    message: "Project details",
    messagePlaceholder:
      "What problem are you looking to solve? Tell us about your goals, progress or timeline.",
    messageDescription: "10–3,000 characters. A brief overview is enough.",
    consent:
      "I agree that PhaseTide may contact me about this inquiry and have read the ",
    privacy: "privacy notice",
    punctuation: ".",
    submitting: "Sending…",
    submit: "Send inquiry",
    sent: "Inquiry sent",
    failed: "Inquiry not sent",
    networkError: `We could not connect. Your details are still on this page. Try again or email ${site.email}.`,
  },
};

function englishStatus(success: boolean, status: number) {
  if (success) return "We’ll follow up at the email address you provided.";
  if (status === 422) return "Check the highlighted fields and try again.";
  if (status === 413)
    return "Your message is too long. Shorten it and try again.";
  return `Your details are still on this page. Try again or email ${site.email}.`;
}

export function ContactForm({
  locale = "zh-CN",
  serviceLabels = serviceOptions,
}: {
  locale?: SiteLocale;
  serviceLabels?: readonly string[];
}) {
  const copy = formCopy[locale];
  const isEnglish = locale === "en";
  const [chosenService, setService] = useState<string | undefined>(undefined);
  const selected = useSearchParams().get("service") || "";
  const service =
    chosenService ??
    ((serviceOptions as readonly string[]).includes(selected) ? selected : "");
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState<{
    success: boolean;
    message: string;
  } | null>(null);
  const feedback = useRef<HTMLDivElement>(null);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const form = event.currentTarget;
    const fields = new FormData(form);
    const payload = {
      ...Object.fromEntries(fields.entries()),
      service,
      consent,
    };
    const result = validateLead(payload, locale);
    setErrors(result.errors);
    setStatus(null);
    if (!result.data) {
      const first = Object.keys(result.errors)[0];
      (form.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }
    setPending(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(result.data),
        signal: AbortSignal.timeout(15000),
      });
      const body: { message?: string; errors?: FieldErrors } =
        await response.json();
      const serverErrors = body.errors;
      if (serverErrors)
        setErrors(
          isEnglish
            ? Object.fromEntries(
                Object.entries(contactValidationErrors.en).filter(
                  ([field]) => field in serverErrors,
                ),
              )
            : serverErrors,
        );
      setStatus({
        success: response.ok,
        message: isEnglish
          ? englishStatus(response.ok, response.status)
          : body.message || "发送失败，请稍后重试。",
      });
      if (response.ok) {
        form.reset();
        setService("");
        setConsent(false);
      }
    } catch {
      setStatus({
        success: false,
        message: copy.networkError,
      });
    } finally {
      setPending(false);
      requestAnimationFrame(() => feedback.current?.focus());
    }
  }
  return (
    <form
      onSubmit={submit}
      noValidate
      aria-label={copy.label}
      className="md:border-l md:border-border md:pl-10 lg:pl-12"
    >
      <FieldGroup>
        <FieldGroup className="grid gap-5 sm:grid-cols-2">
          <Field data-invalid={!!errors.name}>
            <FieldLabel htmlFor="name">
              {copy.name} <span className="text-primary">*</span>
            </FieldLabel>
            <Input
              id="name"
              name="name"
              placeholder={copy.namePlaceholder}
              autoComplete="name"
              maxLength={80}
              required
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? "name-error" : undefined}
            />
            <FieldError id="name-error">{errors.name}</FieldError>
          </Field>
          <Field data-invalid={!!errors.email}>
            <FieldLabel htmlFor="email">
              {copy.email} <span className="text-primary">*</span>
            </FieldLabel>
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="you@company.com"
              autoComplete="email"
              maxLength={254}
              required
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "email-error" : undefined}
            />
            <FieldError id="email-error">{errors.email}</FieldError>
          </Field>
        </FieldGroup>
        <Field data-invalid={!!errors.company}>
          <FieldLabel htmlFor="company">
            {copy.company}{" "}
            <span className="font-normal text-muted-foreground">
              {copy.optional}
            </span>
          </FieldLabel>
          <Input
            id="company"
            name="company"
            placeholder={copy.companyPlaceholder}
            autoComplete="organization"
            maxLength={120}
            aria-invalid={!!errors.company}
          />
          <FieldError>{errors.company}</FieldError>
        </Field>
        <Field data-invalid={!!errors.service}>
          <FieldLabel htmlFor="service">
            {copy.service} <span className="text-primary">*</span>
          </FieldLabel>
          <NativeSelect
            id="service"
            name="service"
            value={service}
            onChange={(event) => setService(event.target.value)}
            required
            aria-invalid={!!errors.service}
            aria-describedby={errors.service ? "service-error" : undefined}
            className="w-full"
          >
            <NativeSelectOption value="" disabled>
              {copy.servicePlaceholder}
            </NativeSelectOption>
            {serviceOptions.map((option, index) => (
              <NativeSelectOption key={option} value={option}>
                {serviceLabels[index] ?? option}
              </NativeSelectOption>
            ))}
          </NativeSelect>
          <FieldError id="service-error">{errors.service}</FieldError>
        </Field>
        <Field data-invalid={!!errors.message}>
          <FieldLabel htmlFor="message">
            {copy.message} <span className="text-primary">*</span>
          </FieldLabel>
          <Textarea
            id="message"
            name="message"
            placeholder={copy.messagePlaceholder}
            rows={4}
            minLength={10}
            maxLength={3000}
            required
            aria-invalid={!!errors.message}
            aria-describedby="message-description message-error"
          />
          <FieldDescription id="message-description">
            {copy.messageDescription}
          </FieldDescription>
          <FieldError id="message-error">{errors.message}</FieldError>
        </Field>
        <div hidden aria-hidden="true">
          <label htmlFor="website">Website</label>
          <input id="website" name="website" tabIndex={-1} autoComplete="off" />
        </div>
        <Field data-invalid={!!errors.consent}>
          <div className="flex items-start gap-3">
            <Checkbox
              id="consent"
              aria-labelledby="consent-label"
              name="consent"
              checked={consent}
              onCheckedChange={setConsent}
              aria-invalid={!!errors.consent}
              aria-describedby={errors.consent ? "consent-error" : undefined}
            />
            <label
              htmlFor="consent"
              id="consent-label"
              className="text-xs leading-5 text-muted-foreground"
            >
              {copy.consent}
              <Link
                href={isEnglish ? "/en/privacy" : "/privacy"}
                target="_blank"
                className="text-primary underline underline-offset-2"
              >
                {copy.privacy}
              </Link>
              {copy.punctuation}
            </label>
          </div>
          <FieldError id="consent-error">{errors.consent}</FieldError>
        </Field>
        <Button type="submit" size="lg" disabled={pending} className="w-full">
          {pending ? (
            <>
              <LoaderCircle className="animate-spin" data-icon="inline-start" />
              {copy.submitting}
            </>
          ) : (
            <>
              {copy.submit}
              <ArrowUpRight data-icon="inline-end" />
            </>
          )}
        </Button>
        {status && (
          <div ref={feedback} tabIndex={-1} aria-live="polite">
            <Alert variant={status.success ? "default" : "destructive"}>
              {status.success ? <CircleCheck /> : <Info />}
              <AlertTitle>
                {status.success ? copy.sent : copy.failed}
              </AlertTitle>
              <AlertDescription>{status.message}</AlertDescription>
            </Alert>
          </div>
        )}
      </FieldGroup>
    </form>
  );
}
