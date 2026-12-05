import type { SiteLocale } from "./locales";
import { serviceOptions } from "./site";

export type Lead = {
  name: string;
  email: string;
  company: string;
  service: string;
  message: string;
  consent: boolean;
  website: string;
};
export type FieldErrors = Partial<Record<keyof Lead, string>>;
export const contactValidationErrors = {
  "zh-CN": {
    name: "请填写姓名（不超过 80 字）。",
    email: "请填写有效的邮箱地址。",
    company: "公司名称请控制在 120 字以内。",
    service: "请选择您感兴趣的服务。",
    message: "请用 10–3000 字介绍您的需求。",
    consent: "请同意我们就此需求与您联系。",
  },
  en: {
    name: "Enter your name (up to 80 characters).",
    email: "Enter a valid email address.",
    company: "Enter a company name of up to 120 characters.",
    service: "Select a service.",
    message: "Describe your project in 10–3,000 characters.",
    consent: "Please agree to be contacted about this inquiry.",
  },
} satisfies Record<SiteLocale, FieldErrors>;

export function validateLead(
  value: unknown,
  locale: SiteLocale = "zh-CN",
): {
  data?: Lead;
  errors: FieldErrors;
} {
  const raw =
    value && typeof value === "object"
      ? (value as Record<string, unknown>)
      : {};
  const string = (key: string) =>
    typeof raw[key] === "string" ? (raw[key] as string).trim() : "";
  const data: Lead = {
    name: string("name"),
    email: string("email"),
    company: string("company"),
    service: string("service"),
    message: string("message"),
    website: string("website"),
    consent: raw.consent === true,
  };
  const messages = contactValidationErrors[locale];
  const errors: FieldErrors = {};
  if (!data.name || data.name.length > 80) errors.name = messages.name;
  if (
    !/^[^\s@<>,;:"()\\\p{Cc}]+@[^\s@<>,;:"()\\\p{Cc}]+\.[^\s@<>,;:"()\\\p{Cc}]+$/u.test(
      data.email,
    ) ||
    data.email.length > 254
  )
    errors.email = messages.email;
  if (data.company.length > 120) errors.company = messages.company;
  if (!(serviceOptions as readonly string[]).includes(data.service))
    errors.service = messages.service;
  if (data.message.length < 10 || data.message.length > 3000)
    errors.message = messages.message;
  if (!data.consent) errors.consent = messages.consent;
  return Object.keys(errors).length ? { errors } : { data, errors };
}
