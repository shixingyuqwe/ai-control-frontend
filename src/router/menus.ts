import type { ComponentType, ReactNode } from 'react';
import { createElement } from 'react';
import {
  DashboardOutlined,
  TeamOutlined,
  SettingOutlined,
  AppstoreOutlined,
  SafetyCertificateOutlined,
  NodeIndexOutlined,
} from '@ant-design/icons';

export interface MenuRoute {
  path?: string;
  name: string;
  icon?: ReactNode;
  /** Lazy page component — only needed for leaf routes with a path */
  component?: () => Promise<{ default: ComponentType }>;
  routes?: MenuRoute[];
}

export const menuRoutes: MenuRoute[] = [
  {
    path: '/dashboard',
    name: '租户管理列表',
    icon: createElement(DashboardOutlined),
    component: () => import('@/pages/dashboard').then((m) => ({ default: m.DashboardPage })),
  },
  {
    path: '/app-management',
    name: '应用故障管理',
    icon: createElement(AppstoreOutlined),
    component: () => import('@/pages/dashboard').then((m) => ({ default: m.DashboardPage })), // TODO: replace with real page
  },
  {
    name: '系统维运',
    routes: [
      {
        path: '/license',
        name: '授权中心 (License)',
        icon: createElement(SafetyCertificateOutlined),
        component: () => import('@/pages/dashboard').then((m) => ({ default: m.DashboardPage })), // TODO: replace
      },
      {
        path: '/routing',
        name: '能力路由配置',
        icon: createElement(NodeIndexOutlined),
        component: () => import('@/pages/dashboard').then((m) => ({ default: m.DashboardPage })), // TODO: replace
      },
    ],
  },
  {
    name: '系统管理',
    routes: [
      {
        path: '/system/user',
        name: '用户管理',
        icon: createElement(TeamOutlined),
        component: () => import('@/pages/dashboard').then((m) => ({ default: m.DashboardPage })), // TODO: replace
      },
      {
        path: '/system/role',
        name: '角色管理',
        icon: createElement(SafetyCertificateOutlined),
        component: () => import('@/pages/dashboard').then((m) => ({ default: m.DashboardPage })), // TODO: replace
      },
      {
        path: '/settings',
        name: '系统设置',
        icon: createElement(SettingOutlined),
        component: () => import('@/pages/dashboard').then((m) => ({ default: m.DashboardPage })), // TODO: replace
      },
    ],
  },
];
