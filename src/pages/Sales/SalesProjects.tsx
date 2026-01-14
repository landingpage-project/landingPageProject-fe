import { Tag, Tooltip, message, Spin, Empty } from "antd";
import {
  Copy,
  ExternalLink,
  Calendar,
  LayoutGrid,
  List as ListIcon,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import projectApi from "../../apis/projectApi";
import { useAuthStore } from "../../stores/useAuthStore";

const SalesProjects = () => {
  const [viewMode, setViewMode] = useState<"grid" | "list">("list");
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const { user } = useAuthStore();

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
    // Ưu tiên sử dụng liveUrl lưu trong DB
    if (project.status === "published" && project.liveUrl) {
      const separator = project.liveUrl.includes("?") ? "&" : "?";
      return `${project.liveUrl}${separator}ref=${username}`;
    }
    return `${window.location.origin}/view/${project._id}?ref=${username}`;
  };

  const handleCopyLink = (project: any, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    const link = getProjectLink(project);
    navigator.clipboard.writeText(link);
    message.success("Đã sao chép liên kết cá nhân hóa!");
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
            Dự án của tôi
          </h1>
          <p className="text-gray-500 mt-1 md:mt-2 text-sm md:text-base">
            Quản lý và chia sẻ các Landing Page dành riêng cho bạn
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

      {projects.length === 0 ? (
        <Empty description="Bạn chưa có dự án nào" />
      ) : (
        <div
          className={
            viewMode === "grid"
              ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6"
              : "flex flex-col gap-4"
          }
        >
          {projects.map((project) => (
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
                {/* Status Badge for List View Mobile */}
                {viewMode === "list" && (
                  <div className="sm:hidden">
                    <Tag
                      className="mr-0"
                      color={
                        project.status === "published" ? "green" : "orange"
                      }
                    >
                      {project.status === "published" ? "Published" : "Draft"}
                    </Tag>
                  </div>
                )}
                {viewMode === "grid" && (
                  <Tag
                    className="mr-0"
                    color={project.status === "published" ? "green" : "orange"}
                  >
                    {project.status === "published" ? "Published" : "Draft"}
                  </Tag>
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
              <div
                className={`flex items-center gap-2 ${
                  viewMode === "list"
                    ? "w-full sm:w-auto sm:ml-4 sm:border-l sm:pl-4 border-gray-100 justify-end"
                    : "p-4 pt-0 grid grid-cols-2 w-full"
                }`}
              >
                <Tooltip
                  title={
                    project.status === "published"
                      ? "Mở Website"
                      : "Xem trước (Preview)"
                  }
                >
                  <Link
                    to={getProjectLink(project)}
                    target="_blank"
                    className={`flex items-center justify-center gap-2 rounded-lg font-medium transition-colors ${
                      viewMode === "list"
                        ? "p-2 text-gray-600 hover:bg-gray-100 hover:text-blue-600 flex-1 sm:flex-none border sm:border-none border-gray-200"
                        : "py-2 bg-gray-50 text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    <ExternalLink size={18} />
                    {(viewMode === "grid" || viewMode === "list") && ( // Show label on mobile list view too for better touch target
                      <span className="sm:hidden text-sm">
                        {project.status === "published" ? "Mở Web" : "Preview"}
                      </span>
                    )}
                    {viewMode === "grid" && (
                      <span className="hidden sm:inline text-sm">
                        {project.status === "published"
                          ? "Open Website"
                          : "Preview"}
                      </span>
                    )}
                  </Link>
                </Tooltip>

                <Tooltip title="Sao chép Link">
                  <button
                    onClick={(e) => handleCopyLink(project, e)}
                    className={`flex items-center justify-center gap-2 rounded-lg font-medium transition-colors cursor-pointer ${
                      viewMode === "list"
                        ? "p-2 text-gray-600 hover:bg-gray-100 hover:text-blue-600 flex-1 sm:flex-none border sm:border-none border-gray-200"
                        : "py-2 bg-blue-50 text-blue-600 hover:bg-blue-100"
                    }`}
                  >
                    <Copy size={18} />
                    {(viewMode === "grid" || viewMode === "list") && ( // Show label on mobile list view
                      <span className="sm:hidden text-sm">Copy</span>
                    )}
                    {viewMode === "grid" && (
                      <span className="hidden sm:inline text-sm whitespace-nowrap">
                        Copy Link
                      </span>
                    )}
                  </button>
                </Tooltip>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SalesProjects;
