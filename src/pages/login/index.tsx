import { useState } from 'react';
import { Form, Input, Button, Card, message } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import { useNavigate } from '@tanstack/react-router';
import { authService } from '@/services/auth';
import { useAuthStore } from '@/stores/use-auth-store';
import type { LoginParams } from '@/types';

export function LoginPage() {
  const [form] = Form.useForm<LoginParams>();
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const setToken = useAuthStore((s) => s.setToken);
  const setUser = useAuthStore((s) => s.setUser);

  const handleLogin = async (values: LoginParams) => {
    setLoading(true);
    try {
      const res = await authService.login(values);
      if (res.code === 0 && res.data) {
        setToken(res.data.accessToken, res.data.refreshToken);
        const profileRes = await authService.getProfile();
        if (profileRes.code === 0 && profileRes.data) {
          setUser(profileRes.data);
        }
        navigate({ to: '/dashboard' });
      } else {
        message.error(res.message || '登录失败');
      }
    } catch {
      message.error('网络错误，请稍后重试');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="w-[400px] shadow-lg" bordered={false}>
      <div className="mb-8 text-center">
        <h1 className="text-2xl font-semibold text-gray-800">AI Portal</h1>
        <p className="mt-2 text-sm text-gray-500">AI 统一管控后台</p>
      </div>
      <Form form={form} onFinish={handleLogin} layout="vertical" size="large">
        <Form.Item name="username" rules={[{ required: true, message: '请输入用户名' }]}>
          <Input prefix={<UserOutlined />} placeholder="用户名" />
        </Form.Item>
        <Form.Item name="password" rules={[{ required: true, message: '请输入密码' }]}>
          <Input.Password prefix={<LockOutlined />} placeholder="密码" />
        </Form.Item>
        <Form.Item>
          <Button type="primary" htmlType="submit" block loading={loading}>
            登录
          </Button>
        </Form.Item>
      </Form>
    </Card>
  );
}
