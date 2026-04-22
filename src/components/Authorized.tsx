import type { ReactNode } from 'react';
import { usePermission } from '@/hooks/usePermission';

interface AuthorizedProps {
  code: string;
  children: ReactNode;
  fallback?: ReactNode;
}

export function Authorized({ code, children, fallback = null }: AuthorizedProps) {
  const { hasPermission } = usePermission();
  return hasPermission(code) ? <>{children}</> : <>{fallback}</>;
}
