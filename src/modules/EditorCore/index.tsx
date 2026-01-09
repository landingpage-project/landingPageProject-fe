import { Editor, Frame, Element, useEditor } from "@craftjs/core";
import { Drawer, Grid, Button } from "antd"; // Added Layout, Grid, Button
import { Menu as MenuIcon } from "lucide-react"; // Added MenuIcon
import { useState, useEffect } from "react"; // Added useState, useEffect

import { Topbar } from "./ui/Topbar/TopBar";
import { UnifiedLeftPanel } from "./ui/UnifiedLeftPanel";
import { RenderNode } from "./ui/Canvas/RenderNode";
import { MovableLayer } from "./ui/Canvas/MovableLayer";
import { DataLoading } from "./core/DataLoading";
import * as DefaultTools from "./components";
import { DataProvider } from "./contexts/DataContext";
import { CursorProvider } from "./contexts/CursorContext";
import { ModalProvider } from "./contexts/ModalContext";
import { DeviceProvider, useDevice } from "./contexts/DeviceContext";
import { EditorEvents } from "../../modules/EditorCore/hooks/useHotKeys";

interface EditorLayoutProps {
  showSidebar?: boolean;
  showTopbar?: boolean;
  json?: string | null;
  onSave?: (json: string) => void;
}

const { useBreakpoint } = Grid;

const EditorLayout = ({
  showSidebar,
  showTopbar,
  json,
  onSave,
}: EditorLayoutProps) => {
  const { device } = useDevice(); // Lấy state device (Mobile/Desktop)
  const { enabled } = useEditor((state) => ({
    enabled: state.options.enabled,
  }));

  const screens = useBreakpoint();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  // Default to desktop if screens is empty (SSR) but client side it updates.
  // !screens.md implies < 768px.
  const isMobile = screens.md === false;

  return (
    <div className="h-screen flex flex-col overflow-hidden bg-gray-100">
      <EditorEvents />
      {/* 1. Topbar */}
      {showTopbar && <Topbar onSave={onSave} />}

      <div className="flex flex-1 overflow-hidden h-full">
        {/* 2. Sidebar (Toolbox) */}
        {showSidebar && enabled && (
          <UnifiedLeftPanel isMobile={isMobile} initialCollapsed={isMobile} />
        )}

        {/* 3. Canvas Area (Vùng vẽ) */}
        <div
          className={`flex-1 bg-gray-200 ${
            enabled ? "p-0 md:p-8" : ""
          } overflow-auto flex justify-center relative transition-all duration-300 scrollbar-hide`}
        >
          <div
            className={`
              craftjs-renderer bg-white shadow-2xl relative transition-all duration-300 
              ${
                device === "mobile"
                  ? "w-[375px] h-[812px] my-8 border-8 border-gray-800 rounded-[30px] overflow-hidden" // iPhone X Style
                  : "w-full min-h-screen" // Desktop Full
              }
            `}
          >
            {/* Logic nạp dữ liệu cũ (nếu có) */}
            <DataLoading json={json} />

            <Frame>
              {/* Nội dung mặc định nếu JSON rỗng (Trang trắng) */}
              <Element is={DefaultTools.Page} canvas>
                <Element is={DefaultTools.Section} canvas padding={40}>
                  <DefaultTools.Text text="Bắt đầu thiết kế trang Landing Page của bạn..." />
                </Element>
              </Element>
            </Frame>

            {/* Layer hỗ trợ kéo thả & QuickToolbar */}
            <MovableLayer />
          </div>
        </div>
      </div>
    </div>
  );
};

export interface EditorCoreProps {
  json?: string | null; // Dữ liệu thiết kế (JSON String)
  onSave?: (json: string) => void; // Callback khi bấm nút Save
  enabled?: boolean; // Chế độ Edit (true) hay View (false)
  enabledComponents?: any; // cho phép chọn các component mong muốn
  config?: {
    // Cấu hình giao diện
    showSidebar?: boolean;
    showTopbar?: boolean;
  };
  userData?: any; // Dữ liệu user (Sales info)
}

export const EditorCore = ({
  json,
  onSave,
  enabled = true,
  enabledComponents = {},
  config = { showSidebar: true, showTopbar: true },
  userData,
}: EditorCoreProps) => {
  // Gom component mặc định + component truyền vào từ props
  const allResolvers = { ...DefaultTools, ...enabledComponents };

  return (
    // Bọc Provider cho thiết bị (Mobile/Desktop)
    <DataProvider initialData={userData}>
      <CursorProvider>
        <ModalProvider>
          <DeviceProvider>
            <Editor
              resolver={allResolvers}
              onRender={RenderNode} // Custom UI khi hover (Khung xanh)
              enabled={enabled} // Quan trọng: Quyết định Edit hay View mode
            >
              <EditorLayout
                showSidebar={config.showSidebar}
                showTopbar={config.showTopbar}
                json={json}
                onSave={onSave}
              />
            </Editor>
          </DeviceProvider>
        </ModalProvider>
      </CursorProvider>
    </DataProvider>
  );
};
