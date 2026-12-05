# PhaseTide 相位潮汐官网

[简体中文官网](https://www.phasetide.com/) · [English website](https://www.phasetide.com/en)

PhaseTide (相位潮汐) is a Shenzhen technology company offering custom software development, forward deployed engineering (FDE), and AI model training and deployment.

中英双语企业官网，基于 Next.js 16 App Router、React 19、TypeScript、Tailwind CSS 4、shadcn/ui（Base UI）与 Lucide。适合直接导入 Vercel。首页正文在服务端生成，导航与表单为独立客户端组件，无外部字体依赖。

## 本地开发

需要 Node.js 22 或更新 LTS 版本。

```sh
npm ci
npm run dev
```

访问 http://localhost:3000 。检查：`npm run lint`、`npm run build`。格式化：`npm run format`。

## Vercel 部署

1. 将仓库推送至 GitHub，在 Vercel 中 Import Project。
2. Framework Preset 选择 **Next.js**，根目录使用仓库根目录。构建命令 `npm run build`，输出目录保持默认。
3. 配置下方 Bark 环境变量，再部署。
4. 添加 `phasetide.com` 和需要的 `www` 域名，按 Vercel 提示配置 DNS。站点 URL 集中在 `src/lib/site.ts`。
5. 正式开放表单前，在 Vercel Firewall 为 `/api/contact` 配置限流，并做一次真实推送测试。

无需 `vercel.json`，无需独立后端服务器。

## 咨询通知

表单字段：姓名、邮箱、公司（选填）、服务方向、项目需求、联系授权。接口位于 `src/app/api/contact/route.ts`。

咨询通过 Bark 推送到指定设备，通知包含客户邮箱及完整需求。长需求会拆成带共同编号的多条通知。网站不保存咨询记录，也不会自动给客户发邮件。

```sh
cp .env.example .env.local
```

将 Bark App 提供的完整 HTTPS 推送地址设为 `BARK_PUSH_URL`。在 Vercel 的 Production 环境中保存为敏感变量并重新部署。该地址含有设备密钥，仅在服务端使用。

Bark 接受所有推送后，表单才显示成功。未配置或推送失败时，页面保留填写内容并提供公司邮箱。表单使用前后端共享校验、同源检查、24 KB 请求体限制、蜜罐字段和超时。

## 维护结构

- `/` 和 `/en` 使用相同的页面组件，分别提供可直接访问的中英文页面。首页的规范网址和双向语言标记由 `src/lib/home-seo.ts` 统一生成。网站地图包含两版首页。
- `src/lib/site-en.ts`：英文服务和页面文案。
- `src/lib/site.ts`：公司信息、服务内容、流程与导航。
- `src/components/site/`：各官网区块与表单。
- `src/components/ui/`：通过官方 CLI 安装的 shadcn/ui 组件；按钮和输入控件统一调整为适合官网的 44–48px 高度。
- `src/lib/contact.ts`：共享表单校验。
- `src/app/globals.css`：主题 token、少量基础规则，布局使用 Tailwind。
- `public/phasetide-mark.png`：按用户提供的蓝紫绿波形 Logo 制作的透明标识；品牌文字是独立 HTML。
- `public/phase-wave.png`：首屏装饰图；Next Image 负责优化与响应式输出。
- `src/app/privacy/`：简明联系表单隐私说明。
- `docs/design.md`：设计方向和技术选择。

添加组件：`npx shadcn@latest add <component>`。更新前保留现有品牌样式修改。

## 实现参考

- [Next.js 服务端与客户端组件](https://nextjs.org/docs/app/getting-started/server-and-client-components)
- [shadcn/ui Next.js 安装](https://ui.shadcn.com/docs/installation/next)
- [Vercel 环境变量](https://vercel.com/docs/environment-variables)
- [Bark 推送接口](https://github.com/Finb/bark-server/blob/master/docs/API_V2.md)
