import { request } from './request';
import type { AppUser, LoginParams, LoginResult, ApiResponse } from '@/types';

// TODO: 对接真实接口后删除此 mock 数据
const MOCK_USER: AppUser = {
  id: '1',
  username: 'admin',
  nickname: '管理员',
  roles: ['admin'],
  permissions: ['*'],
};

const useMock = true; // TODO: 对接接口后改为 false 或删除

export const authService = {
  async login(params: LoginParams): Promise<ApiResponse<LoginResult>> {
    if (useMock) {
      // 模拟登录：任意用户名密码均可通过
      await new Promise((r) => setTimeout(r, 500));
      return { code: 0, data: { accessToken: 'mock-token', refreshToken: 'mock-refresh' }, message: 'ok' };
    }
    return request.post('auth/login', { json: params }).json<ApiResponse<LoginResult>>();
  },

  async getProfile(): Promise<ApiResponse<AppUser>> {
    if (useMock) {
      return { code: 0, data: MOCK_USER, message: 'ok' };
    }
    return request.get('auth/profile').json<ApiResponse<AppUser>>();
  },

  logout() {
    return request.post('auth/logout').json<ApiResponse<null>>();
  },

  changePassword(params: { oldPassword: string; newPassword: string }) {
    return request.post('auth/change-password', { json: params }).json<ApiResponse<null>>();
  },
};
