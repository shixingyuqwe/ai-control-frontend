import { ProLayout } from '@ant-design/pro-components';
import { Link, Outlet, useLocation } from '@tanstack/react-router';
import { Dropdown } from 'antd';
import { useAuthStore } from '@/stores/use-auth-store';
import { useAppStore } from '@/stores/use-app-store';
import { menuRoutes } from '@/router/menus';

export function AdminLayout() {
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const collapsed = useAppStore((s) => s.sidebarCollapsed);
  const toggleSidebar = useAppStore((s) => s.toggleSidebar);
  const location = useLocation();

  return (
    <ProLayout
      title="AI Portal"
      logo={null}
      layout="mix"
      fixSiderbar
      collapsed={collapsed}
      onCollapse={toggleSidebar}
      location={{ pathname: location.pathname }}
      route={{ path: '/', routes: menuRoutes }}
      menuItemRender={(item, dom) => {
        if (!item.path) return dom;
        return <Link to={item.path}>{dom}</Link>;
      }}
      avatarProps={{
        title: user?.nickname || user?.username || 'Admin',
        size: 'small',
        render: (_props, dom) => (
          <Dropdown
            menu={{
              items: [
                { key: 'logout', label: '退出登录' },
              ],
              onClick: ({ key }) => {
                if (key === 'logout') logout();
              },
            }}
          >
            {dom}
          </Dropdown>
        ),
      }}
    >
      <Outlet />
    </ProLayout>
  );
}
