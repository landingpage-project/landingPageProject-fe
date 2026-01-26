import { Tag, Tooltip, message, Spin, Empty, Modal, Input, Tabs } from "antd";
import {
  Calendar,
  LayoutGrid,
  List as ListIcon,
  FileStack,
  Trash2,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

import { useAuthStore } from "../../stores/useAuthStore";
import projectApi from "../../apis/projectApi";
import ProjectActionButtons from "./ProjectActionButtons";

const SalesProjects = () => {
  const [activeTab, setActiveTab] = useState("templates");
  const [viewMode, setViewMode] = useState<"grid" | "list">("list");
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [cloneModalOpen, setCloneModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<any>(null);
  const [cloneName, setCloneName] = useState("");
  const [cloneLoading, setCloneLoading] = useState(false);
  const { user } = useAuthStore();
  const navigate = useNavigate();

  // Filter projects based on active tab
  const filteredProjects = projects.filter((project) => {
    if (activeTab === "templates") {
      // Show projects not owned by user
      return project.createdBy?._id !== user?._id;
    } else {
      // Show only user's own projects
      return project.createdBy?._id === user?._id;
    }
  });

  useEffect(() => {
    const fetchProjects = async () => {
      setLoading(true);
      try {
        const res: any = await projectApi.getAllProject({
          page: 1,
          limit: 100,
        });
        if (res.success) {
          setProjects(res.data);
        }
      } catch (error) {
        console.error("Failed to fetch projects", error);
        message.error("Lỗi tải danh sách dự án");
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);

  // hàm lấy link project
  const getProjectLink = (project: any) => {
    const username = user?.username || "sale";
    const systemDomain = import.meta.env.VITE_SYSTEM_DOMAIN || "lvh.me:3000";

    // Nếu đã publish và có subdomain -> Tự build link theo domain hiện tại
    if (project.status === "published" && project.subdomain) {
      return `https://${project.subdomain}.${systemDomain}?ref=${username}`;
    }

    // Nếu chưa publish -> Link preview
    return `https://${systemDomain}/view/${project._id}?ref=${username}`;
  };

  const handleCopyLink = (project: any, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    const link = getProjectLink(project);
    navigator.clipboard.writeText(link);
    message.success("Đã sao chép liên kết cá nhân hóa!");
  };

  const handleOpenCloneModal = (project: any, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setSelectedProject(project);
    setCloneName(`${project.name} - Copy`);
    setCloneModalOpen(true);
  };

  const handleClone = async () => {
    if (!cloneName.trim()) {
      message.error("Vui lòng nhập tên project");
      return;
    }

    setCloneLoading(true);
    try {
      const res: any = await projectApi.cloneProject(
        selectedProject._id,
        cloneName,
      );
      if (res.success) {
        message.success("Clone project thành công!");
        setCloneModalOpen(false);
        // Navigate to editor with newly cloned project
        navigate(`/editor/${res.data._id}`);
      }
    } catch (error: any) {
      console.error("Failed to clone project", error);
      message.error(error.response?.data?.message || "Lỗi khi clone project");
    } finally {
      setCloneLoading(false);
    }
  };

  const handleDelete = async (project: any, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    // Confirm before delete
    const confirmed = window.confirm(
      `Bạn có chắc chắn muốn xóa dự án "${project.name}"?`,
    );
    if (!confirmed) return;

    try {
      const res: any = await projectApi.deleteProject(project._id);
      if (res.success) {
        message.success("Đã xóa dự án thành công!");
        // Refresh project list
        const projectsRes: any = await projectApi.getAllProject({
          page: 1,
          limit: 100,
        });
        if (projectsRes.success) {
          setProjects(projectsRes.data);
        }
      }
    } catch (error: any) {
      console.error("Failed to delete project", error);
      message.error(error.response?.data?.message || "Lỗi khi xóa dự án");
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("vi-VN");
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <Spin size="large" />
      </div>
    );
  }

  return (
    <div className="p-2 md:p-6 max-w-[1600px] mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 md:mb-8 gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 tracking-tight">
            {activeTab === "templates" ? "Thư viện Template" : "Dự án của tôi"}
          </h1>
          <p className="text-gray-500 mt-1 md:mt-2 text-sm md:text-base">
            {activeTab === "templates"
              ? "Chọn và clone template từ Marketing để bắt đầu"
              : "Quản lý và chia sẻ các Landing Page dành riêng cho bạn"}
          </p>
        </div>

        <div className="bg-gray-100 p-1 rounded-lg hidden md:flex items-center self-end md:self-auto">
          <button
            onClick={() => setViewMode("grid")}
            className={`p-2 rounded-md transition-all ${
              viewMode === "grid"
                ? "bg-white shadow-sm text-blue-600"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            <LayoutGrid size={20} />
          </button>
          <button
            onClick={() => setViewMode("list")}
            className={`p-2 rounded-md transition-all ${
              viewMode === "list"
                ? "bg-white shadow-sm text-blue-600"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            <ListIcon size={20} />
          </button>
        </div>
      </div>

      {/* Tabs */}
      <Tabs
        activeKey={activeTab}
        onChange={setActiveTab}
        className="mb-6"
        items={[
          {
            key: "templates",
            label: (
              <span className="flex items-center gap-2">
                <FileStack size={16} />
                <span>Templates Marketing</span>
              </span>
            ),
          },
          {
            key: "my-projects",
            label: (
              <span className="flex items-center gap-2">
                <Calendar size={16} />
                <span>Dự án của tôi</span>
              </span>
            ),
          },
        ]}
      />

      {filteredProjects.length === 0 ? (
        <Empty
          description={
            activeTab === "templates"
              ? "Chưa có template nào từ Marketing"
              : "Bạn chưa có dự án nào"
          }
        />
      ) : (
        <div
          className={
            viewMode === "grid"
              ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6"
              : "flex flex-col gap-4"
          }
        >
          {filteredProjects.map((project) => (
            <div
              key={project._id}
              className={`
                bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300
                ${
                  viewMode === "list"
                    ? "flex flex-col sm:flex-row items-start sm:items-center p-4 gap-4 sm:gap-6"
                    : "flex flex-col h-full"
                }`}
            >
              {/* Header / Icon Part */}
              <div
                className={`${
                  viewMode === "list"
                    ? "flex justify-between w-full sm:w-auto sm:block min-w-[60px]"
                    : "p-4 pb-0 flex justify-between items-start"
                }`}
              >
                <div
                  className={`bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center ${
                    viewMode === "list" ? "w-12 h-12" : "w-10 h-10 p-2"
                  }`}
                >
                  <Calendar size={viewMode === "list" ? 24 : 20} />
                </div>
                {/* Status & Template Badges */}
                {viewMode === "list" && (
                  <div className="sm:hidden block">
                    {project.isTemplate && (
                      <Tag color="purple" className="text-xs py-0 mr-3">
                        Template
                      </Tag>
                    )}
                    <Tag
                      className="mr-0 text-center text-xs py-0"
                      color={
                        project.status === "published" ? "green" : "orange"
                      }
                    >
                      {project.status === "published" ? "Published" : "Draft"}
                    </Tag>
                  </div>
                )}
                {viewMode === "grid" && (
                  <div className="flex items-start gap-2">
                    <div className="flex flex-col gap-1 flex-1">
                      {project.isTemplate && (
                        <Tag color="purple" className="text-xs py-0">
                          Template
                        </Tag>
                      )}
                      <Tag
                        className="mr-0 text-center text-xs py-0"
                        color={
                          project.status === "published" ? "green" : "orange"
                        }
                      >
                        {project.status === "published" ? "Published" : "Draft"}
                      </Tag>
                    </div>
                    {/* Delete icon - only for owned projects in My Projects tab */}
                    {activeTab === "my-projects" && (
                      <Tooltip title="Xóa dự án">
                        <button
                          onClick={(e) => handleDelete(project, e)}
                          className="p-1.5 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                        >
                          <Trash2 size={16} />
                        </button>
                      </Tooltip>
                    )}
                  </div>
                )}
              </div>

              {/* Content Part */}
              <div
                className={`flex-1 ${
                  viewMode === "grid" ? "p-4" : "w-full sm:w-auto"
                }`}
              >
                <div className="mb-1">
                  {viewMode === "list" && (
                    <div className="hidden sm:flex items-center gap-3 mb-1">
                      {project.isTemplate && <Tag color="purple">Template</Tag>}
                      <Tag
                        className="mr-0"
                        color={
                          project.status === "published" ? "green" : "orange"
                        }
                      >
                        {project.status === "published" ? "Published" : "Draft"}
                      </Tag>
                      <span className="text-xs text-gray-500">
                        Updated: {formatDate(project.updatedAt)}
                      </span>
                    </div>
                  )}
                  <Link
                    to={getProjectLink(project)}
                    target="_blank"
                    className="text-lg font-bold text-gray-800 hover:text-blue-600 transition-colors line-clamp-2"
                    title={project.name}
                  >
                    {project.name}
                  </Link>
                  {/* Parent project info for clones */}
                  {project.parentProject && (
                    <div className="text-xs text-gray-500 mt-1">
                      Cloned from: {project.parentProject.name}
                    </div>
                  )}
                  {/* Mobile Update Date for List View */}
                  {viewMode === "list" && (
                    <div className="sm:hidden text-xs text-gray-500 mt-1">
                      Updated: {formatDate(project.updatedAt)}
                    </div>
                  )}
                  {viewMode === "grid" && (
                    <div className="text-xs text-gray-500 mt-2">
                      Updated: {formatDate(project.updatedAt)}
                    </div>
                  )}
                </div>
              </div>

              {/* Metrics Part - Only visible in List or Bottom of Grid */}
              <div
                className={`${
                  viewMode === "list"
                    ? "flex items-center gap-8 border-t sm:border-t-0 sm:border-l border-gray-100 pt-4 sm:pt-0 sm:pl-6 w-full sm:w-auto sm:min-w-[200px]"
                    : "mt-auto border-t border-gray-100 p-4"
                }`}
              >
                <div
                  className={`flex ${
                    viewMode === "list"
                      ? "gap-8 w-full sm:w-auto justify-around sm:justify-start"
                      : "justify-between w-full"
                  }`}
                >
                  <div className="text-center">
                    <div className="font-bold text-gray-800 text-lg">{0}</div>
                    <div className="text-xs text-gray-500 uppercase tracking-wide">
                      Lượt xem
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="font-bold text-green-600 text-lg">{0}</div>
                    <div className="text-xs text-gray-500 uppercase tracking-wide">
                      Quan tâm
                    </div>
                  </div>
                </div>
              </div>

              {/* Actions Part */}
              <ProjectActionButtons
                project={project}
                viewMode={viewMode}
                user={user}
                onCopyLink={handleCopyLink}
                onClone={handleOpenCloneModal}
                onDelete={handleDelete}
                getProjectLink={getProjectLink}
                showDelete={activeTab === "my-projects"}
              />
            </div>
          ))}
        </div>
      )}

      {/* Clone Modal */}
      <Modal
        title="Clone Template"
        open={cloneModalOpen}
        onOk={handleClone}
        onCancel={() => setCloneModalOpen(false)}
        confirmLoading={cloneLoading}
        okText="Clone"
        cancelText="Hủy"
      >
        <div className="py-4">
          <p className="text-sm text-gray-600 mb-4">
            Clone template "{selectedProject?.name}" để tạo phiên bản riêng của
            bạn
          </p>
          <Input
            placeholder="Nhập tên project mới"
            value={cloneName}
            onChange={(e) => setCloneName(e.target.value)}
            onPressEnter={handleClone}
            autoFocus
          />
        </div>
      </Modal>
    </div>
  );
};

export default SalesProjects;
