import { Button, Form, Input, Card, message } from "antd";
import { Link, useNavigate } from "react-router-dom";
import { Lock, Mail, User, ArrowRight } from "lucide-react";
import { useState } from "react";

import { authApi } from "../../apis/authApi";

const Register = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const onFinish = async (values: any) => {
    setLoading(true);
    try {
      const payload = {
        ...values,
        username: values.name, // Map name to username as per backend requirement
      };

      const res: any = await authApi.register(payload);
      if (res.success) {
        message.success("Đăng ký thành công! Vui lòng đăng nhập.");
        navigate("/auth/login");
      }
    } catch (error: any) {
      message.error(error.response?.data?.message || "Đăng ký thất bại");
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
            Tạo tài khoản mới
          </h1>
          <p className="text-gray-500 mt-2">
            Đăng ký để bắt đầu trải nghiệm thiết kế Landing Page
          </p>
        </div>

        <Card
          className="shadow-xl border-gray-100 rounded-2xl overflow-hidden"
          bodyStyle={{ padding: "40px 32px" }}
        >
          <Form
            name="register"
            layout="vertical"
            onFinish={onFinish}
            size="large"
          >
            <Form.Item
              name="name"
              rules={[{ required: true, message: "Vui lòng nhập họ tên!" }]}
            >
              <Input
                prefix={<User size={18} className="text-gray-400 mr-2" />}
                placeholder="Họ và tên"
                className="rounded-lg py-2.5"
              />
            </Form.Item>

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

            <Form.Item className="mb-4">
              <Button
                type="primary"
                htmlType="submit"
                block
                loading={loading}
                className="h-12 text-base font-semibold rounded-lg bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-100 flex items-center justify-center gap-2"
              >
                Đăng ký ngay
                {!loading && <ArrowRight size={18} />}
              </Button>
            </Form.Item>

            <div className="text-center">
              <span className="text-gray-500">Đã có tài khoản? </span>
              <Link
                to="/auth/login"
                className="text-blue-600 hover:text-blue-700 font-semibold"
              >
                Đăng nhập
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

export default Register;
