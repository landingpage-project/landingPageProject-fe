import { Button, Card, Form, Input, Avatar, Upload, message } from "antd";
import {
  User,
  Upload as UploadIcon,
  Mail,
  Phone,
  Globe,
  Briefcase,
} from "lucide-react";

const SalesProfile = () => {
  const [form] = Form.useForm();

  // Mock data based on App.tsx example
  const initialValues = {
    name: "Tran Xuan Phat",
    position: "Trưởng phòng Kinh doanh",
    phone: "0935047403",
    email: "phattran052004@gmail.com",
    website: "https://www.facebook.com/phat.tran.306106",
    avatar: "https://i.pravatar.cc/150?u=sale",
  };

  const handleFinish = (values: any) => {
    console.log("Updated Profile:", values);
    message.success("Cập nhật thông tin thành công!");
  };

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
                src={initialValues.avatar}
                icon={<User />}
                className="border-4 border-gray-100"
              />
              <Upload showUploadList={false}>
                <Button
                  type="primary"
                  shape="circle"
                  icon={<UploadIcon size={16} />}
                  className="absolute bottom-0 right-0"
                />
              </Upload>
            </div>
            <h3 className="text-lg font-semibold">{initialValues.name}</h3>
            <p className="text-gray-500">{initialValues.position}</p>
          </Card>
        </div>

        {/* Right Column - Form */}
        <div className="md:col-span-2">
          <Card title="Chỉnh sửa thông tin" className="shadow-sm">
            <Form
              form={form}
              layout="vertical"
              initialValues={initialValues}
              onFinish={handleFinish}
            >
              <Form.Item
                label="Họ và tên"
                name="name"
                rules={[{ required: true }]}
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
                  rules={[{ required: true }]}
                >
                  <Input
                    prefix={<Phone size={16} className="text-gray-400" />}
                    placeholder="Nhập số điện thoại"
                  />
                </Form.Item>

                <Form.Item
                  label="Email"
                  name="email"
                  rules={[{ type: "email" }]}
                >
                  <Input
                    prefix={<Mail size={16} className="text-gray-400" />}
                    placeholder="Nhập email liên hệ"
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
                <Button type="primary" htmlType="submit" size="large">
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
