import { Button, Checkbox, Form, Input, Card, message } from "antd";
import { Link, useNavigate } from "react-router-dom";
import { Lock, Mail, ArrowRight } from "lucide-react";
import { useAuthStore } from "../../stores/useAuthStore";
import { useState } from "react";

import { authApi } from "../../apis/authApi";

const Login = () => {
  const navigate = useNavigate();
  const setLogin = useAuthStore((state) => state.setLogin);
  const [loading, setLoading] = useState(false);

  const onFinish = async (values: any) => {
    setLoading(true);
    try {
      const res: any = await authApi.login(values);
      if (res.success) {
        setLogin(res.data.accessToken, res.refreshToken, res.data); // data contains user info
        message.success("Đăng nhập thành công!");
        navigate("/");
      }
    } catch (error: any) {
      message.error(error.response?.data?.message || "Đăng nhập thất bại");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-blue-600 text-white font-bold text-2xl mb-4 shadow-lg shadow-blue-200">
            P
          </div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">
            Chào mừng trở lại!
          </h1>
          <p className="text-gray-500 mt-2">
            Đăng nhập để quản lý và tạo Landing Page của bạn
          </p>
        </div>

        <Card
          className="shadow-xl border-gray-100 rounded-2xl overflow-hidden"
          bodyStyle={{ padding: "40px 32px" }}
        >
          <Form
            name="login"
            layout="vertical"
            initialValues={{ remember: true }}
            onFinish={onFinish}
            size="large"
          >
            <Form.Item
              name="email"
              rules={[
                { required: true, message: "Vui lòng nhập Email!" },
                { type: "email", message: "Email không hợp lệ!" },
              ]}
            >
              <Input
                prefix={<Mail size={18} className="text-gray-400 mr-2" />}
                placeholder="Email của bạn"
                className="rounded-lg py-2.5"
              />
            </Form.Item>

            <Form.Item
              name="password"
              rules={[{ required: true, message: "Vui lòng nhập mật khẩu!" }]}
            >
              <Input.Password
                prefix={<Lock size={18} className="text-gray-400 mr-2" />}
                placeholder="Mật khẩu"
                className="rounded-lg py-2.5"
              />
            </Form.Item>

            <div className="flex items-center justify-between mb-6">
              <Form.Item name="remember" valuePropName="checked" noStyle>
                <Checkbox className="text-gray-500">Ghi nhớ đăng nhập</Checkbox>
              </Form.Item>
              <a
                className="text-blue-600 hover:text-blue-700 font-medium text-sm"
                href=""
              >
                Quên mật khẩu?
              </a>
            </div>

            <Form.Item className="mb-4">
              <Button
                type="primary"
                htmlType="submit"
                block
                loading={loading}
                className="h-12 text-base font-semibold rounded-lg bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-100 flex items-center justify-center gap-2"
              >
                Đăng nhập
                {!loading && <ArrowRight size={18} />}
              </Button>
            </Form.Item>

            <div className="text-center">
              <span className="text-gray-500">Chưa có tài khoản? </span>
              <Link
                to="/auth/register"
                className="text-blue-600 hover:text-blue-700 font-semibold"
              >
                Đăng ký ngay
              </Link>
            </div>
          </Form>
        </Card>

        <div className="text-center mt-8 text-sm text-gray-400">
          © 2026 PageBuilder. All rights reserved.
        </div>
      </div>
    </div>
  );
};

export default Login;
