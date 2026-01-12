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
        {showSidebar && enabled && <UnifiedLeftPanel initialCollapsed={isMobile} isMobile={isMobile}/>}

        {/* 3. Canvas Area (Vùng vẽ) */}
        <div
          className={`flex-1 h-full relative overflow-auto bg-gray-200 flex justify-center transition-all duration-300 scrollbar-hide ${
            enabled ? "py-8" : ""
          }`}
        >
          {/* --- ARTBOARD (Trang giấy) --- */}
          <div
            id="craft-artboard"
            className={`
              bg-white shadow-2xl relative transition-all duration-300 ease-in-out origin-top flex-shrink-0
              ${enabled ? "ring-1 ring-gray-300" : ""} 
            `}
            style={{
              // LOGIC QUAN TRỌNG NHẤT:
              width: device === "mobile" ? "375px" : "1280px",

              // Mobile: Fixed height viewport. Desktop: Min height page.
              height: device === "mobile" ? "812px" : "auto",
              minHeight: device === "mobile" ? "unset" : "100vh",

              // Bo góc và viền nếu là Mobile/Tablet giả lập
              borderRadius: device !== "desktop" ? "30px" : "0px",
              border: device !== "desktop" ? "12px solid #333" : "none",

              // Mobile Clip content
              overflow: device === "mobile" ? "hidden" : "visible",
            }}
          >
            {/* mô phỏng tai thỏ */}
            {device === "mobile" && (
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-[120px] h-[30px] bg-[#1f2937] z-50 rounded-b-[20px] pointer-events-none"></div>
            )}
            {/* --- NỘI DUNG --- */}
            <div
              className={`w-full h-full relative ${
                device === "mobile" ? "overflow-y-auto bg-white" : ""
              }`}
            >
              <DataLoading json={json} />

              <Frame>
                <Element is={DefaultTools.Page} canvas>
                  <Element is={DefaultTools.Section} canvas padding={40}>
                    <DefaultTools.Text text="Bắt đầu thiết kế trang Landing Page của bạn..." />
                  </Element>
                </Element>
              </Frame>

              {enabled && <MovableLayer />}
            </div>

            {/* mô phỏng nút home */}
            {device === "mobile" && (
              <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-[100px] h-[5px] bg-gray-800 rounded-full z-50 pointer-events-none opacity-20"></div>
            )}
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
