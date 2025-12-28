import { Button } from "antd";
import {
  ArrowLeft,
  Monitor,
  Smartphone,
  Save,
  Eye,
  Undo,
  Redo,
  EyeOff,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useEditor } from "@craftjs/core";

type TopbarProps = {
  viewMode: "desktop" | "mobile";
  setViewMode: (mode: "desktop" | "mobile") => void;
};

export const Topbar = ({ viewMode, setViewMode }: TopbarProps) => {
  const navigate = useNavigate();
  const { actions, query, enabled } = useEditor((state, query) => ({
    canUndo: query.history.canUndo(),
    canRedo: query.history.canRedo(),
    enabled: state.options.enabled,
  }));

  
  
  const togglePreview = () => {
    const jsonState = query.serialize()
  
    console.log(JSON.parse(jsonState));
    // 1. Nếu đang chuẩn bị vào chế độ Preview -> Bỏ chọn tất cả item
    if (enabled) {
      actions.selectNode([]);
    }

    // 2. Toggle trạng thái enabled của Craft.js
    actions.setOptions((options) => (options.enabled = !enabled));
  };
  return (
    <div className="h-14 bg-white border-b flex items-center justify-between px-4 shadow-sm z-50 relative">
      <div className="flex items-center gap-3">
        <Button
          type="text"
          icon={<ArrowLeft size={18} />}
          onClick={() => navigate("/")}
        />

        <div className="flex items-center gap-1 border-l pl-3 ml-1">
          <Button
            type="text"
            icon={<Undo size={18} />}
            disabled={!query.history.canUndo() || !enabled}
            onClick={() => actions.history.undo()}
            title="Hoàn tác (Ctrl+Z)"
          />
          <Button
            type="text"
            icon={<Redo size={18} />}
            disabled={!query.history.canRedo()}
            onClick={() => actions.history.redo()}
            title="Làm lại (Ctrl+Y)"
          />
        </div>

        <span className="font-bold text-gray-700">Landing Page Demo</span>
      </div>

      <div className="flex bg-gray-100 p-1 rounded-md">
        <button
          onClick={() => setViewMode("desktop")}
          className={`p-1.5 rounded transition-all ${
            viewMode === "desktop"
              ? "bg-white shadow-sm text-blue-600"
              : "text-gray-500 hover:text-blue-600"
          }`}
        >
          <Monitor size={18} />
        </button>
        <button
          onClick={() => setViewMode("mobile")}
          className={`p-1.5 rounded transition-all ${
            viewMode === "mobile"
              ? "bg-white shadow-sm text-blue-600"
              : "text-gray-500 hover:text-blue-600"
          }`}
        >
          <Smartphone size={18} />
        </button>
      </div>

      <div className="flex gap-2">
        <Button
          type={enabled ? "default" : "primary"}
          icon={enabled ? <Eye size={16} /> : <EyeOff size={16} />}
          onClick={togglePreview}
        >
          {enabled ? "Xem trước" : "Kết thúc xem trước"}
        </Button>
        <Button type="primary" icon={<Save size={16} />}>
          Xuất bản
        </Button>
      </div>
    </div>
  );
};
