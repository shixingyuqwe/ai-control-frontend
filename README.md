# AI Portal - 统一管控后台

基于 React 19 + Rsbuild 2 的 AI 中后台管理系统。

## 技术栈

| 类别 | 技术 |
|------|------|
| 框架 | React 19, TypeScript 6 |
| 构建 | Rsbuild 2 (Rspack) |
| UI | Ant Design 5, ProComponents, Tailwind CSS 4 |
| 路由 | TanStack Router |
| 请求 | Ky 2 + TanStack Query |
| 状态 | Zustand 5 |
| 校验 | Zod 4 |
| Lint | Biome |

## 项目结构

```
src/
├── assets/           # 静态资源 (icons/, images/)
├── components/       # 通用组件 (ErrorBoundary, PageLoading, Authorized)
├── constants/        # 常量定义
├── hooks/            # 自定义 Hooks
├── layouts/          # 布局 (RootLayout, AdminLayout, BlankLayout)
├── pages/            # 页面组件
│   ├── 404/
│   ├── dashboard/
│   └── login/
├── router/           # 路由配置 + 菜单 (单一数据源)
├── services/         # API 请求层 (request.ts + 业务 service)
├── stores/           # Zustand 状态管理
├── types/            # TypeScript 类型定义
└── utils/            # 工具函数
```

## 快速开始

```bash
# 安装依赖
pnpm install

# 启动开发服务器
pnpm dev

# 类型检查
pnpm type-check

# 代码检查
pnpm lint

# 代码格式化
pnpm format

# 生产构建
pnpm build

# 预览生产构建
pnpm preview
```

## 环境变量

| 变量 | 说明 | 默认值 |
|------|------|--------|
| `PUBLIC_API_PREFIX` | API 请求前缀 | `/api` |

- `.env` — 所有环境共享
- `.env.development` — 开发环境
- `.env.production` — 生产环境
- `.env.local` — 本地覆盖 (git 忽略)

## Docker 部署

```bash
# 构建镜像
docker build -t ai-portal .

# 运行 (API_UPSTREAM 为后端地址)
docker run -d -p 80:80 -e API_UPSTREAM=http://your-backend:3000 ai-portal
```

## 架构要点

- **路由单一数据源**: `src/router/menus.ts` 同时驱动菜单渲染和路由生成，新增页面只改一处
- **Token 自动刷新**: 401 时自动用 refreshToken 刷新，并发请求排队等待
- **ErrorBoundary + Suspense**: 全局错误兜底 + lazy 路由加载态
- **生产安全**: sourceMap 仅开发环境开启，ErrorBoundary 生产环境隐藏错误详情
