# 课栈 KeZhan · 在线课程演示站

一个使用 Next.js 14 + TypeScript + Tailwind 搭建的在线网课电商平台演示站。

> 所有数据均为前端 mock，使用 `localStorage` 持久化，无需后端即可完整体验。

## ✨ 功能特性

### 用户端
- 🏠 **课程市场**：分类筛选、关键词搜索、课程详情、购物车
- 💰 **账户中心**：账户概览、消费清单（充值/扣费/代付到账全记录）、订单管理
- 🔗 **代付系统**：生成专属代付链接，发给朋友替你付款（朋友无需登录）
- 🔐 **登录注册**：本地账号体系，自动持久化

### 管理后台 `/admin`
- 📊 仪表盘：GMV、代付成交、用户、待支付链接
- 📚 课程管理：增删改查
- 👤 用户管理
- 📦 订单管理
- 💰 财务中心：平台账单总账，可按类型/用户筛选
- 🔗 代付监控：所有代付链接状态一览

## 🚀 在线演示

部署到 Vercel 后访问对应域名即可，演示账号：

| 角色 | 用户名 | 密码 |
|---|---|---|
| 普通用户 | `demo` | `123456` |
| 管理员 | `admin` | `admin123` |

也可以现场注册新账号。

## 🛠 本地运行

```bash
npm install
npm run dev
# 访问 http://localhost:3000
```

清除演示数据：浏览器控制台执行 `localStorage.clear()` 后刷新。

## 📦 一键部署

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

无需任何配置，导入 GitHub 仓库即可自动部署。

## 🧰 技术栈

- **框架**：Next.js 14 (App Router)
- **语言**：TypeScript
- **样式**：Tailwind CSS
- **状态**：React Context + localStorage
- **数据**：前端 mock（详见 `lib/seed.ts`）

## 📁 目录结构

```
app/
  page.tsx              首页（课程列表）
  courses/[id]/         课程详情
  cart/                 购物车 + 代付链接生成
  pay/[token]/          代付页面（朋友访问）
  login/ register/      登录注册
  account/              用户中心
    billing/            消费清单
    orders/             我的订单
    proxy/              代付链接管理
  admin/                管理后台
components/             公共组件
lib/
  types.ts              数据模型
  seed.ts               初始 mock 数据
  store.tsx             全局状态 + 业务逻辑
```

## 📄 License

MIT
