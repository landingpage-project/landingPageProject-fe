import { Tooltip } from "antd";
import { Copy, ExternalLink, FileStack, Edit, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";

interface ProjectActionButtonsProps {
  project: any;
  viewMode: "grid" | "list";
  user: any;
  onCopyLink: (project: any, e: React.MouseEvent) => void;
  onClone: (project: any, e: React.MouseEvent) => void;
  onDelete?: (project: any, e: React.MouseEvent) => void;
  getProjectLink: (project: any) => string;
  showDelete?: boolean; // Show delete button for owned projects
}

const ProjectActionButtons = ({
  project,
  viewMode,
  user,
  onCopyLink,
  onClone,
  onDelete,
  getProjectLink,
  showDelete = false,
}: ProjectActionButtonsProps) => {
  return (
    <div
      className={`flex items-center ${
        viewMode === "list"
          ? "gap-2 w-full sm:w-auto sm:ml-4 sm:border-l sm:pl-4 border-gray-100 justify-end flex-wrap"
          : "flex-col gap-2 p-4 pt-0 w-full"
      }`}
    >
      {/* Edit Button - only for owned projects */}
      {showDelete && (
        <Tooltip title="Chỉnh sửa">
          <Link
            to={`/editor/${project._id}`}
            className={`flex items-center justify-center gap-2 rounded-lg font-medium transition-colors ${
              viewMode === "list"
                ? "p-2 text-gray-600 hover:bg-gray-100 hover:text-blue-600 flex-1 sm:flex-none border sm:border-none border-gray-200"
                : "py-2 px-4 bg-blue-50 text-blue-600 hover:bg-blue-100 w-full"
            }`}
          >
            <Edit size={18} />
            {(viewMode === "grid" || viewMode === "list") && (
              <span className="sm:hidden text-sm">Edit</span>
            )}
            {viewMode === "grid" && (
              <span className="hidden sm:inline text-sm">Chỉnh sửa</span>
            )}
          </Link>
        </Tooltip>
      )}

      {/* Preview/Open Button */}
      <Tooltip
        title={
          project.status === "published" ? "Mở Website" : "Xem trước (Preview)"
        }
      >
        <Link
          to={getProjectLink(project)}
          target="_blank"
          className={`flex items-center justify-center gap-2 rounded-lg font-medium transition-colors ${
            viewMode === "list"
              ? "p-2 text-gray-600 hover:bg-gray-100 hover:text-blue-600 flex-1 sm:flex-none border sm:border-none border-gray-200"
              : "py-2 px-4 bg-gray-50 text-gray-700 hover:bg-gray-100 w-full"
          }`}
        >
          <ExternalLink size={18} />
          {(viewMode === "grid" || viewMode === "list") && (
            <span className="sm:hidden text-sm">
              {project.status === "published" ? "Mở Web" : "Preview"}
            </span>
          )}
          {viewMode === "grid" && (
            <span className="hidden sm:inline text-sm">
              {project.status === "published" ? "Open" : "Preview"}
            </span>
          )}
        </Link>
      </Tooltip>

      {/* Copy Link Button */}
      <Tooltip title="Sao chép Link">
        <button
          onClick={(e) => onCopyLink(project, e)}
          className={`flex items-center justify-center gap-2 rounded-lg font-medium transition-colors cursor-pointer ${
            viewMode === "list"
              ? "p-2 text-gray-600 hover:bg-gray-100 hover:text-blue-600 flex-1 sm:flex-none border sm:border-none border-gray-200"
              : "py-2 px-4 bg-blue-50 text-blue-600 hover:bg-blue-100 w-full"
          }`}
        >
          <Copy size={18} />
          {(viewMode === "grid" || viewMode === "list") && (
            <span className="sm:hidden text-sm">Copy</span>
          )}
          {viewMode === "grid" && (
            <span className="hidden sm:inline text-sm whitespace-nowrap">
              Copy Link
            </span>
          )}
        </button>
      </Tooltip>

      {/* Clone Button - only for templates not owned by user */}
      {project.isTemplate && project.createdBy?._id !== user?._id && (
        <Tooltip title="Sao chép template này">
          <button
            onClick={(e) => onClone(project, e)}
            className={`flex items-center justify-center gap-2 rounded-lg font-medium transition-colors cursor-pointer ${
              viewMode === "list"
                ? "p-2 text-gray-600 hover:bg-gray-100 hover:text-blue-600 flex-1 sm:flex-none border sm:border-none border-gray-200"
                : "py-2 px-4 bg-gray-50 text-gray-700 hover:bg-gray-100 w-full"
            }`}
          >
            <FileStack size={18} />
            {(viewMode === "grid" || viewMode === "list") && (
              <span className="sm:hidden text-sm">Clone</span>
            )}
            {viewMode === "grid" && (
              <span className="hidden sm:inline text-sm whitespace-nowrap">
                Clone Template
              </span>
            )}
          </button>
        </Tooltip>
      )}

      {/* Delete Button - only for list view and owned projects */}
      {viewMode === "list" && showDelete && onDelete && (
        <Tooltip title="Xóa dự án">
          <button
            onClick={(e) => onDelete(project, e)}
            className="p-2 text-red-600 hover:bg-red-50 hover:text-red-700 flex-1 sm:flex-none border sm:border-none border-red-200 flex items-center justify-center gap-2 rounded-lg font-medium transition-colors cursor-pointer"
          >
            <Trash2 size={18} />
            <span className="sm:hidden text-sm">Xóa</span>
          </button>
        </Tooltip>
      )}
    </div>
  );
};

export default ProjectActionButtons;
