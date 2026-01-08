import { Button, Card, Form, Input, Avatar, Upload, message, Spin } from "antd";
import {
  User,
  Upload as UploadIcon,
  Mail,
  Phone,
  Globe,
  Briefcase,
} from "lucide-react";
import { useEffect, useState } from "react";

import { useAuthStore } from "../../stores/useAuthStore";
import { userApi } from "../../apis/userApi";

const SalesProfile = () => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [avatarUrl, setAvatarUrl] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [file, setFile] = useState<File | null>(null);

  const { user, updateUser } = useAuthStore();

  useEffect(() => {
    if (user) {
      const { profile, email, username, position } = user;
      setUserEmail(email || "");
      setAvatarUrl(profile?.avatarUrl || "");
      form.setFieldsValue({
        name: profile?.fullName || username,
        phone: profile?.phoneNumber,
        email: email,
        website: profile?.websiteUrl,
        position: position,
      });
    }
  }, [user, form]);

  const handleFinish = async (values: any) => {
    setSubmitting(true);
    try {
      const payload = {
        fullName: values.name,
        phoneNumber: values.phone,
        websiteUrl: values.website,
        position: values.position,
        avatarUrl: file ? undefined : avatarUrl, // Keep old url if no new file, backend handles priority
      };

      const formData = new FormData();
      formData.append("saleInfo", JSON.stringify(payload));
      if (file) {
        formData.append("avatar", file);
      }

      const res: any = await userApi.updateSaleInfo(formData);
      if (res.success) {
        updateUser(res.data);
        message.success("Cập nhật thông tin thành công!");
      }
    } catch (error) {
      console.error("Update failed", error);
      message.error("Cập nhật thất bại");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <Spin size="large" />
      </div>
    );
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6 text-gray-800">
        Thông tin cá nhân (Sales)
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left Column - Avatar */}
        <div className="md:col-span-1">
          <Card className="text-center shadow-sm">
            <div className="mb-4 relative inline-block">
              <Avatar
                size={120}
                src={avatarUrl || "https://i.pravatar.cc/150?u=sale"}
                icon={<User />}
                className="border-4 border-gray-100"
              />
              <Upload
                showUploadList={false}
                beforeUpload={(file) => {
                  setFile(file);
                  setAvatarUrl(URL.createObjectURL(file));
                  return false;
                }}
              >
                <Button
                  type="primary"
                  shape="circle"
                  icon={<UploadIcon size={16} />}
                  className="absolute bottom-0 right-0"
                />
              </Upload>
            </div>
            <h3 className="text-lg font-semibold">
              {form.getFieldValue("name") || "Tên người dùng"}
            </h3>
            <p className="text-gray-500 capitalize">{user?.role}</p>
          </Card>
        </div>

        {/* Right Column - Form */}
        <div className="md:col-span-2">
          <Card title="Chỉnh sửa thông tin" className="shadow-sm">
            <Form form={form} layout="vertical" onFinish={handleFinish}>
              <Form.Item
                label="Họ và tên"
                name="name"
                rules={[{ required: true, message: "Vui lòng nhập họ tên" }]}
              >
                <Input
                  prefix={<User size={16} className="text-gray-400" />}
                  placeholder="Nhập họ tên"
                />
              </Form.Item>

              <Form.Item label="Chức vụ" name="position">
                <Input
                  prefix={<Briefcase size={16} className="text-gray-400" />}
                  placeholder="Ví dụ: Trưởng phòng Kinh doanh"
                />
              </Form.Item>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Form.Item
                  label="Số điện thoại"
                  name="phone"
                  rules={[{ required: true, message: "Vui lòng nhập SĐT" }]}
                >
                  <Input
                    prefix={<Phone size={16} className="text-gray-400" />}
                    placeholder="Nhập số điện thoại"
                  />
                </Form.Item>

                <Form.Item label="Email" name="email">
                  <Input
                    prefix={<Mail size={16} className="text-gray-400" />}
                    placeholder="Nhập email liên hệ"
                    disabled // Email usually can't be changed here easily without verification
                  />
                </Form.Item>
              </div>

              <Form.Item label="Website / Facebook cá nhân" name="website">
                <Input
                  prefix={<Globe size={16} className="text-gray-400" />}
                  placeholder="https://..."
                />
              </Form.Item>

              <Form.Item className="mb-0 text-right">
                <Button
                  loading={submitting}
                  disabled={submitting}
                  type="primary"
                  htmlType="submit"
                  size="large"
                >
                  Lưu thay đổi
                </Button>
              </Form.Item>
            </Form>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default SalesProfile;
