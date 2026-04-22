export interface AppUser {
  id: string;
  username: string;
  nickname: string;
  avatar?: string;
  roles: string[];
  permissions: string[];
}

export interface LoginParams {
  username: string;
  password: string;
}

export interface LoginResult {
  accessToken: string;
  refreshToken: string;
}

export interface ApiResponse<T = unknown> {
  code: number;
  data: T | null;
  message: string;
}

export interface PaginationParams {
  current: number;
  pageSize: number;
}

export interface PaginationResult<T> {
  list: T[];
  total: number;
}
