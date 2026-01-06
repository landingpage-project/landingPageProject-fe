import { Button, message } from "antd";
import { useNavigate, useParams } from "react-router-dom";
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
import { useEditor } from "@craftjs/core";
import { useState } from "react";
import projectApi from "../../../../apis/projectApi";
import { useDevice } from "../../contexts/DeviceContext";

type TopbarProps = {
  onSave?: (json: string) => void;
};

export const Topbar = ({ onSave }: TopbarProps) => {
  const navigate = useNavigate();
  // id project
  const { id } = useParams();

  // loading state
  const [isSaving, setIsSaving] = useState(false);

  const { device, setDevice } = useDevice();

  const { actions, query, enabled } = useEditor((state, query) => ({
    canUndo: query.history.canUndo(),
    canRedo: query.history.canRedo(),
    enabled: state.options.enabled,
  }));

  const togglePreview = () => {
    // 1. Nếu đang chuẩn bị vào chế độ Preview -> Bỏ chọn tất cả item
    if (enabled) {
      actions.selectNode([]);
    }

    // 2. Toggle trạng thái enabled của Craft.js
    actions.setOptions((options) => (options.enabled = !enabled));
  };

  const handleSave = () => {
    if (onSave) {
      const json = query.serialize();
      onSave(json);
    }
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
          onClick={() => setDevice("desktop")}
          className={`p-1.5 rounded transition-all ${
            device === "desktop"
              ? "bg-white shadow-sm text-blue-600"
              : "text-gray-500 hover:text-blue-600"
          }`}
        >
          <Monitor size={18} />
        </button>
        <button
          onClick={() => setDevice("mobile")}
          className={`p-1.5 rounded transition-all ${
            device === "mobile"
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
        {/* Nút Lưu Nháp (Dùng thường xuyên) */}
        <Button
          type="primary"
          icon={<Save size={16} />}
          onClick={() => handleSave()}
          loading={isSaving}
        >
          Lưu nháp
        </Button>

        {/* Nút Xuất bản (Dùng khi chốt đơn) */}
        {/* <Button
          type="primary"
          icon={<UploadCloud size={16} />} // Đổi icon cho khác biệt
          onClick={() => handleSave("published")}
        >
          Xuất bản
        </Button> */}
      </div>
    </div>
  );
};
