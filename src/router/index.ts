import {
  createRouter,
  createRootRouteWithContext,
  createRoute,
  redirect,
  lazyRouteComponent,
} from '@tanstack/react-router';
import type { QueryClient } from '@tanstack/react-query';
import type { AppUser } from '@/types';
import { menuRoutes, type MenuRoute } from './menus';

// Root route context
interface RouterContext {
  queryClient: QueryClient;
  user: AppUser | null;
}

const rootRoute = createRootRouteWithContext<RouterContext>()({
  component: lazyRouteComponent(() => import('@/layouts/RootLayout')),
});

// Blank layout (login)
const blankLayoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: 'blank-layout',
  component: lazyRouteComponent(() =>
    import('@/layouts/BlankLayout').then((m) => ({ default: m.BlankLayout })),
  ),
});

const loginRoute = createRoute({
  getParentRoute: () => blankLayoutRoute,
  path: '/login',
  component: lazyRouteComponent(() =>
    import('@/pages/login').then((m) => ({ default: m.LoginPage })),
  ),
});

// Admin layout (authenticated)
const adminLayoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: 'admin-layout',
  beforeLoad: ({ context }) => {
    if (!context.user) {
      throw redirect({ to: '/login' });
    }
  },
  component: lazyRouteComponent(() =>
    import('@/layouts/AdminLayout').then((m) => ({ default: m.AdminLayout })),
  ),
});

// Auto-generate page routes from menuRoutes (single source of truth)
function collectLeafRoutes(items: MenuRoute[]): MenuRoute[] {
  const result: MenuRoute[] = [];
  for (const item of items) {
    if (item.path && item.component) {
      result.push(item);
    }
    if (item.routes) {
      result.push(...collectLeafRoutes(item.routes));
    }
  }
  return result;
}

const pageRoutes = collectLeafRoutes(menuRoutes).map((item) =>
  createRoute({
    getParentRoute: () => adminLayoutRoute,
    path: item.path!,
    component: lazyRouteComponent(item.component!),
  }),
);

// 404 catch-all under admin layout
const notFoundRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: '$',
  component: lazyRouteComponent(() =>
    import('@/pages/404').then((m) => ({ default: m.NotFoundPage })),
  ),
});

// Index redirect
const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  beforeLoad: () => {
    throw redirect({ to: '/dashboard' });
  },
});

// Route tree
const routeTree = rootRoute.addChildren([
  indexRoute,
  blankLayoutRoute.addChildren([loginRoute]),
  adminLayoutRoute.addChildren([...pageRoutes, notFoundRoute]),
]);

// Create router once at module level — use router.update() to change context
export const appRouter = createRouter({
  routeTree,
  context: { queryClient: undefined!, user: null },
  defaultPreload: 'intent',
});

// Note: Router type registration is omitted because routes are generated dynamically
// from menuRoutes. TanStack Router's strict path typing doesn't support dynamic route generation.
// Navigation functions (Link, navigate, redirect) will accept any string path.
