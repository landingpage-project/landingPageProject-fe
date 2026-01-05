import { Tag, Tooltip, message } from "antd";
import {
  Copy,
  ExternalLink,
  Calendar,
  LayoutGrid,
  List as ListIcon,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";

const SalesProjects = () => {
  const [viewMode, setViewMode] = useState<"grid" | "list">("list");

  const projects = [
    {
      id: "67531771457884d5f4701290", // Example ID
      name: "Vinhomes Ocean Park 3 - Landing Page Chính",
      thumbnail: "https://via.placeholder.com/400x250?text=VHOP3+Project",
      lastUpdated: "05/01/2026",
      status: "published",
      views: 1250,
      conversions: 45,
    },
    {
      id: "67531771457884d5f4701291",
      name: "Vinhomes Smart City - Căn Hộ Studio",
      thumbnail: "https://via.placeholder.com/400x250?text=Smart+City",
      lastUpdated: "02/01/2026",
      status: "published",
      views: 890,
      conversions: 32,
    },
    {
      id: "67531771457884d5f4701292",
      name: "Grand World Phú Quốc - Shophouse",
      thumbnail: "https://via.placeholder.com/400x250?text=Grand+World",
      lastUpdated: "28/12/2025",
      status: "draft",
      views: 0,
      conversions: 0,
    },
  ];

  const handleCopyLink = (id: string) => {
    // Generate personalized link logic here
    const link = `${window.location.origin}/view/${id}?ref=sale_01`;
    navigator.clipboard.writeText(link);
    message.success("Đã sao chép liên kết cá nhân hóa!");
  };

  return (
    <div className="p-6 max-w-[1600px] mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 tracking-tight">
            Dự án của tôi
          </h1>
          <p className="text-gray-500 mt-2 text-base">
            Quản lý và chia sẻ các Landing Page dành riêng cho bạn
          </p>
        </div>

        <div className="bg-gray-100 p-1 rounded-lg flex items-center">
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

      <div
        className={
          viewMode === "grid"
            ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            : "flex flex-col gap-4"
        }
      >
        {projects.map((project) => (
          <div
            key={project.id}
            className={`
                bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300
                ${
                  viewMode === "list"
                    ? "flex flex-col md:flex-row items-center p-4 gap-6"
                    : "flex flex-col h-full"
                }
            `}
          >
            {/* Header / Icon Part */}
            <div
              className={`
                ${
                  viewMode === "list"
                    ? "min-w-[60px]"
                    : "p-4 pb-0 flex justify-between items-start"
                }
            `}
            >
              <div
                className={`bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center ${
                  viewMode === "list" ? "w-12 h-12" : "w-10 h-10 p-2"
                }`}
              >
                <Calendar size={viewMode === "list" ? 24 : 20} />
              </div>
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
                viewMode === "grid" ? "p-4" : "w-full md:w-auto"
              }`}
            >
              <div className="mb-1">
                {viewMode === "list" && (
                  <div className="flex items-center gap-3 mb-1">
                    <Tag
                      className="mr-0"
                      color={
                        project.status === "published" ? "green" : "orange"
                      }
                    >
                      {project.status === "published" ? "Published" : "Draft"}
                    </Tag>
                    <span className="text-xs text-gray-500">
                      Updated: {project.lastUpdated}
                    </span>
                  </div>
                )}
                <Link
                  to={`/view/${project.id}`}
                  target="_blank"
                  className="text-lg font-bold text-gray-800 hover:text-blue-600 transition-colors line-clamp-2"
                  title={project.name}
                >
                  {project.name}
                </Link>
                {viewMode === "grid" && (
                  <div className="text-xs text-gray-500 mt-2">
                    Updated: {project.lastUpdated}
                  </div>
                )}
              </div>
            </div>

            {/* Metrics Part - Only visible in List or Bottom of Grid */}
            <div
              className={`
                ${
                  viewMode === "list"
                    ? "flex items-center gap-8 border-l border-gray-100 pl-6 my-2 md:my-0 min-w-[200px]"
                    : "mt-auto border-t border-gray-100 p-4"
                }
            `}
            >
              <div
                className={`flex ${
                  viewMode === "list" ? "gap-8" : "justify-between w-full"
                }`}
              >
                <div className="text-center">
                  <div className="font-bold text-gray-800 text-lg">
                    {project.views}
                  </div>
                  <div className="text-xs text-gray-500 uppercase tracking-wide">
                    Lượt xem
                  </div>
                </div>
                <div className="text-center">
                  <div className="font-bold text-green-600 text-lg">
                    {project.conversions}
                  </div>
                  <div className="text-xs text-gray-500 uppercase tracking-wide">
                    Quan tâm
                  </div>
                </div>
              </div>
            </div>

            {/* Actions Part */}
            <div
              className={`
                flex items-center gap-2
                ${
                  viewMode === "list"
                    ? "md:ml-4 border-l pl-4 border-gray-100"
                    : "p-4 pt-0 grid grid-cols-2"
                }
            `}
            >
              <Tooltip title="Xem trang">
                <Link
                  to={`/view/${project.id}`}
                  target="_blank"
                  className={`
                            flex items-center justify-center gap-2 rounded-lg font-medium transition-colors
                            ${
                              viewMode === "list"
                                ? "p-2 text-gray-600 hover:bg-gray-100 hover:text-blue-600"
                                : "py-2 bg-gray-50 text-gray-700 hover:bg-gray-100"
                            }
                        `}
                >
                  <ExternalLink size={18} />
                  {viewMode === "grid" && <span className="text-sm">Xem</span>}
                </Link>
              </Tooltip>

              <Tooltip title="Sao chép Link">
                <button
                  onClick={() => handleCopyLink(project.id)}
                  className={`
                            flex items-center justify-center gap-2 rounded-lg font-medium transition-colors cursor-pointer
                            ${
                              viewMode === "list"
                                ? "p-2 text-gray-600 hover:bg-gray-100 hover:text-blue-600"
                                : "py-2 bg-blue-50 text-blue-600 hover:bg-blue-100"
                            }
                        `}
                >
                  <Copy size={18} />
                  {viewMode === "grid" && (
                    <span className="text-sm">Copy Link</span>
                  )}
                </button>
              </Tooltip>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SalesProjects;
