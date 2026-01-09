import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Table, Tag, Button, Input, Select, message, Dropdown } from "antd";
import { MoreHorizontal, Search, Plus, Trash2, Eye } from "lucide-react";
import { type ColumnsType } from "antd/es/table";
import type { MenuProps } from "antd";
import dayjs from "dayjs";
import projectApi from "../../apis/projectApi";

import { type ProjectDataType } from "../../assets/data";
import CreateProjectModal from "../../components/Modal/CreateProjectModal";

const Pages: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [projects, setProjects] = useState<ProjectDataType[]>([]);
  const [loading, setLoading] = useState(false);
  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 10,
    total: 0,
  });

  const columns: ColumnsType<ProjectDataType> = [
    {
      title: "",
      dataIndex: "checkbox",
      width: 50,
      render: () => <input type="checkbox" />,
    },
    {
      title: "Landing Page",
      dataIndex: "name",
      key: "name",
      render: (text, record) => (
        <div>
          {/* Thêm target="_blank" vào đây */}
          <Link
            to={`/editor/${record.id}`}
            className="font-medium mb-1 block hover:underline" // Thêm block để vùng click rộng hơn
            target="_blank"
            rel="noopener noreferrer"
          >
            {text}
          </Link>

          <div className="text-xs text-text-secondary">
            <span>📅 {record.createdDate}</span>
          </div>
        </div>
      ),
    },
    {
      title: "Trạng thái",
      dataIndex: "status",
      key: "status",
      width: 150,
      render: (status) => {
        const colorMap: Record<string, string> = {
          "CHƯA XUẤT BẢN": "blue",
          "ĐÃ XUẤT BẢN": "green",
          "LƯU TRỮ": "default",
        };
        return <Tag color={colorMap[status] || "default"}>{status}</Tag>;
      },
    },
    {
      title: "Truy cập 📊",
      dataIndex: "views",
      key: "views",
      width: 120,
      align: "center",
    },
    {
      title: "Chuyển đổi 📈",
      dataIndex: "conversions",
      key: "conversions",
      width: 140,
      align: "center",
    },
    {
      title: "Doanh thu 💰",
      dataIndex: "revenue",
      key: "revenue",
      width: 140,
      align: "center",
    },
    {
      title: "",
      key: "action",
      width: 80,
      fixed: "right",
      render: (_, record) => {
        const menuItems: MenuProps["items"] = [
          {
            key: "delete",
            label: (
              <div className="flex items-center gap-2 text-red-500">
                <Trash2 size={16} />
                <span>Xóa</span>
              </div>
            ),
            onClick: () => {
              handleDeleteProject(record.id);
            },
          },
          {
            type: "divider",
          },
          {
            key: "view",
            label: (
              <div className="flex items-center gap-2 text-primary">
                <Eye size={16} />
                <span>Xem</span>
              </div>
            ),
            onClick: () => {
              // handleViewProject(record.id);
              console.log("view project", record.id);
            },
          },
        ];

        return (
          <Dropdown menu={{ items: menuItems }} trigger={["click"]}>
            <Button
              type="text"
              icon={<MoreHorizontal size={16} />}
              className="text-text-secondary"
            />
          </Dropdown>
        );
      },
    },
  ];

  // Fetch projects from API with pagination
  const fetchProjects = async (
    page = pagination.current,
    limit = pagination.pageSize
  ) => {
    setLoading(true);

    try {
      const response: any = await projectApi.getAll({ page, limit });
      const projects = response.data;
      const pagination = response.pagination;

      if (response.success) {
        const transformedData = projects.map((project: any) => ({
          id: project._id,
          name: project.name,
          status:
            project.status === "draft"
              ? "CHƯA XUẤT BẢN"
              : project.status === "published"
              ? "ĐÃ XUẤT BẢN"
              : "LƯU TRỮ",
          createdDate: dayjs(project.createdAt).format("HH:mm DD/MM/YYYY"),
          views: 0,
          conversions: 0,
          revenue: "0đ",
        }));
        setProjects(transformedData);
        setPagination((prev) => ({
          ...prev,
          total: pagination.totalItems,
        }));
      }
    } catch (error: any) {
      console.error("Error fetching projects:", error);
      message.error("Không thể tải danh sách landing pages");
    } finally {
      setLoading(false);
    }
  };

  // Handle pagination change
  const handleTableChange = (page: number, pageSize: number) => {
    setPagination({ current: page, pageSize, total: pagination.total });
  };

  // Fetch projects on component mount
  const handleDeleteProject = async (id: string) => {
    try {
      await projectApi.deleteProject(id);
      message.success("Delete project successfully");
      fetchProjects(pagination.current, pagination.pageSize);
    } catch (error: any) {
      console.error("Error deleting project:", error);
      message.error("Failed to delete project");
    }
  };

  useEffect(() => {
    fetchProjects(pagination.current, pagination.pageSize);
  }, [pagination.current, pagination.pageSize]);

  return (
    <div className="p-6 bg-white">
      {/* Filter and Action Bar */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-6 gap-3">
        <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3 flex-1 w-full md:w-auto">
          <Input
            placeholder="🔍 Tìm kiếm Landing Page"
            className="p-2 rounded-[6px] w-full md:w-auto" // w-full trên mobile
            prefix={<Search size={16} color="#8c8c8c" />}
          />

          <div className="flex gap-3">
            <Select
              defaultValue="all"
              className="w-full md:w-40 flex-1"
              options={[
                { value: "all", label: "Trạng thái" },
                { value: "active", label: "Hoạt động" },
                { value: "draft", label: "Nháp" },
              ]}
            />

            <Select
              defaultValue="all"
              className="w-full md:w-40 flex-1"
              options={[{ value: "all", label: "Thành viên" }]}
            />
          </div>
        </div>

        <Button
          type="primary"
          size="large"
          icon={<Plus size={20} />}
          onClick={() => setIsModalOpen(true)}
          className="bg-gradient-primary border-[1px] rounded-button font-semibold shadow-primary w-full md:w-auto mt-3 md:mt-0"
        >
          Tạo Landing Page
        </Button>
      </div>

      {/* Table */}
      <Table
        rowKey="id"
        columns={columns}
        dataSource={projects}
        loading={loading}
        scroll={{ x: 1000 }}
        pagination={{
          current: pagination.current,
          pageSize: pagination.pageSize,
          total: pagination.total,
          showTotal: (total, range) =>
            `Đang hiển thị ${range[0]}-${range[1]} của ${total} kết quả`,
          showSizeChanger: true,
          pageSizeOptions: ["10", "20", "50", "100"],
          onChange: handleTableChange,
          onShowSizeChange: handleTableChange,
        }}
        className="bg-white rounded-card "
      />

      {/* Create Project Modal */}
      <CreateProjectModal
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={() => {
          setPagination({
            current: 1,
            pageSize: pagination.pageSize,
            total: 0,
          });
          fetchProjects(1, pagination.pageSize);
        }}
      />
    </div>
  );
};

export default Pages;
