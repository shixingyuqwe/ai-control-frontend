# AGENTS.md

You are an expert in React 19, TypeScript 6, Rsbuild 2, Ant Design 5, TanStack Router/Query, Zustand, and Tailwind CSS 4. You write maintainable, performant, and type-safe code following the project's established patterns.

## Commands

- `pnpm dev` - Start the dev server
- `pnpm build` - Build the app for production
- `pnpm preview` - Preview the production build locally
- `pnpm lint` - Run Biome linter
- `pnpm lint:fix` - Auto-fix lint issues
- `pnpm format` - Format code with Biome
- `pnpm type-check` - Run TypeScript type checking

## Architecture

- **Router**: TanStack Router with dynamic route generation from `src/router/menus.ts` (single source of truth for menu + routes)
- **State**: Zustand for client state (`stores/`), TanStack Query for server state
- **Request**: Ky 2 with auto token refresh, unified error handling (`services/request.ts`)
- **Auth**: JWT token in localStorage, auto-restore on refresh via `useAuthStore.init()`
- **CSS**: Tailwind CSS 4 (utilities only, no preflight) + Ant Design 5 theme tokens
- **Layouts**: RootLayout (ErrorBoundary + Suspense) > AdminLayout (ProLayout) / BlankLayout

## Key Patterns

- Add new pages: edit `src/router/menus.ts` only (add path + component loader)
- API services: create in `src/services/`, use `request` from `services/request.ts`
- Types: define in `src/types/`, `ApiResponse<T>` for all API responses
- Permissions: use `<Authorized code="xxx">` component or `usePermission()` hook
- SVG icons: place in `src/assets/icons/`, import with `?react` suffix

## Docs

- Rsbuild: https://rsbuild.rs/llms.txt
- Rspack: https://rspack.rs/llms.txt
- TanStack Router: https://tanstack.com/router
- Ant Design: https://ant.design
- Zustand: https://zustand.docs.pmnd.rs
