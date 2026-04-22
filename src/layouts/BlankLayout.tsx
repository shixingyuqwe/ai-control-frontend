import { Outlet } from '@tanstack/react-router';

export function BlankLayout() {
  return (
    <div className="flex h-screen items-center justify-center bg-gray-50">
      <Outlet />
    </div>
  );
}
