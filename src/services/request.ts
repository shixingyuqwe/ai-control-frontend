import ky from 'ky';
import { message } from 'antd';
import { TOKEN_KEY, REFRESH_TOKEN_KEY, API_PREFIX } from '@/constants';

let isRefreshing = false;
interface PendingRequest {
  resolve: (value: Response | PromiseLike<Response>) => void;
  reject: (reason: Error) => void;
  request: Request;
  options: object;
}

let pendingQueue: PendingRequest[] = [];

function resolveQueue() {
  for (const item of pendingQueue) {
    item.resolve(ky(item.request, item.options) as unknown as Promise<Response>);
  }
  pendingQueue = [];
}

function rejectQueue() {
  for (const item of pendingQueue) {
    item.reject(new Error('Token refresh failed'));
  }
  pendingQueue = [];
}

async function tryRefreshToken(): Promise<boolean> {
  const refreshToken = localStorage.getItem(REFRESH_TOKEN_KEY);
  if (!refreshToken) return false;

  try {
    const res = await ky
      .post(`${API_PREFIX}/auth/refresh`, {
        json: { refreshToken },
      })
      .json<{ code: number; data: { accessToken: string; refreshToken: string } }>();

    if (res.code === 0) {
      localStorage.setItem(TOKEN_KEY, res.data.accessToken);
      localStorage.setItem(REFRESH_TOKEN_KEY, res.data.refreshToken);
      return true;
    }
  } catch {
    // refresh failed
  }
  return false;
}

function handleUnauthorized() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(REFRESH_TOKEN_KEY);
  window.location.href = '/login';
}

export const request = ky.create({
  prefix: API_PREFIX,
  timeout: 30000,
  hooks: {
    beforeRequest: [
      ({ request }) => {
        const token = localStorage.getItem(TOKEN_KEY);
        if (token) {
          request.headers.set('Authorization', `Bearer ${token}`);
        }
      },
    ],
    afterResponse: [
      async ({ request, options, response }) => {
        if (response.status === 401) {
          if (isRefreshing) {
            return new Promise<Response>((resolve, reject) => {
              pendingQueue.push({ resolve, reject, request, options });
            });
          }

          isRefreshing = true;
          const success = await tryRefreshToken();
          isRefreshing = false;

          if (success) {
            resolveQueue();
            return ky(request, options);
          }

          rejectQueue();
          handleUnauthorized();
          return;
        }

        // Unified business error handling
        if (response.ok) {
          const cloned = response.clone();
          try {
            const body = (await cloned.json()) as { code: number; message?: string };
            if (body.code !== 0 && body.message) {
              message.error(body.message);
            }
          } catch {
            // not JSON, skip
          }
        }
      },
    ],
  },
});
