export const homePaths = { "zh-CN": "/", en: "/en" } as const;

export type SiteLocale = keyof typeof homePaths;
