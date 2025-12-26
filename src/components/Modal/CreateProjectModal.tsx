import React, { useState } from "react";
import { Modal, Form, Input, Button } from "antd";
import { Tag, FileText } from "lucide-react";
import { message } from "antd";

import projectApi from "../../apis/projectApi";

type CreateProjectModalProps = {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
};

const CreateProjectModal: React.FC<CreateProjectModalProps> = ({
  open,
  onClose,
  onSuccess,
}) => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const values = await form.validateFields();

      const response:any = await projectApi.createProject(values);

      if (response.success) {
        message.success(response.message);
        form.resetFields();
        onClose();
        onSuccess(); // Refresh projects list from API
      }
    } catch (error: any) {
      const errorMsg = error.response?.data?.error || "Có lỗi xảy ra";
      message.error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    form.resetFields();
    onClose();
  };

  return (
    <Modal
      title={
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
            <FileText size={20} color="#fff" />
          </div>
          <div>
            <h3 className="text-lg font-semibold m-0">Tạo Landing Page Mới</h3>
            <p className="text-xs text-text-secondary m-0">
              Nhập thông tin để tạo landing page
            </p>
          </div>
        </div>
      }
      open={open}
      onCancel={handleCancel}
      footer={null}
      width={520}
      centered
      className="create-project-modal"
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={handleSubmit}
        className="mt-6"
      >
        <Form.Item
          label={
            <span className="text-sm font-medium">
              Tên Landing Page <span className="text-red-500">*</span>
            </span>
          }
          name="name"
          rules={[
            { required: true, message: "Vui lòng nhập tên landing page" },
            { min: 3, message: "Tên phải có ít nhất 3 ký tự" },
            { max: 100, message: "Tên không được quá 100 ký tự" },
          ]}
        >
          <Input
            placeholder="Ví dụ: Landing Page Bán Hàng"
            prefix={<FileText size={16} className="text-text-secondary" />}
            className="p-2 rounded-button text-[16px]"
            size="large"
          />
        </Form.Item>

        <Form.Item
          label={
            <span className="text-sm font-medium">
              Tag <span className="text-text-secondary">(Tùy chọn)</span>
            </span>
          }
          name="tag"
          rules={[{ max: 50, message: "Tag không được quá 50 ký tự" }]}
        >
          <Input
            placeholder="Ví dụ: Marketing, Bán hàng, Sản phẩm"
            prefix={<Tag size={16} className="text-text-secondary" />}
            className="p-2 rounded-button"
            size="large"
          />
        </Form.Item>

        <div className="flex items-center gap-3 mt-6 pt-4 border-t border-border-default">
          <Button
            onClick={handleCancel}
            size="large"
            className="flex-1 rounded-button font-medium"
          >
            Hủy
          </Button>
          <Button
            type="primary"
            htmlType="submit"
            size="large"
            loading={loading}
            className="flex-1 bg-gradient-primary border-none rounded-button font-semibold shadow-primary"
          >
            {loading ? "Đang tạo..." : "Tạo Landing Page"}
          </Button>
        </div>
      </Form>
    </Modal>
  );
};

export default CreateProjectModal;
