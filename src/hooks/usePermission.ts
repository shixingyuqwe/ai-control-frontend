import { useAuthStore } from '@/stores/use-auth-store';

export function usePermission() {
  const permissions = useAuthStore((s) => s.permissions);
  const hasPermission = (code: string) => permissions.includes(code);
  return { hasPermission, permissions };
}
