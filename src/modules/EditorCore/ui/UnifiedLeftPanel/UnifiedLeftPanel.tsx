import { useEditor } from "@craftjs/core";
import { useState, useEffect } from "react";
import {
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ChevronDown,
} from "lucide-react";
import { Button } from "antd";
import ComponentItems from "./ComponentItems";
import SettingsView from "./SettingsView";

interface UnifiedLeftPanelProps {
  initialCollapsed?: boolean;
  isMobile?: boolean; // Add isMobile prop
}

const UnifiedLeftPanel = ({
  initialCollapsed = false,
  isMobile = false,
}: UnifiedLeftPanelProps) => {
  const [isCollapsed, setIsCollapsed] = useState(initialCollapsed);

  // Sync collapsed state when switching modes if needed, but manual control is fine
  // Force collapse on mobile init? Done via initialCollapsed in parent.

  const { selectedIds, activeNodeId } = useEditor((state) => {
    const ids = Array.from(state.events.selected);
    return {
      selectedIds: ids,
      activeNodeId: ids[0],
    };
  });

  const hasSelection = selectedIds.length > 0;

  const panelClass = isMobile
    ? `fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 transition-all duration-300 shadow-[0_-4px_12px_rgba(0,0,0,0.1)] z-[9999] flex flex-col ${
        isCollapsed ? "h-10" : "h-[60vh] rounded-t-xl"
      }`
    : `${
        isCollapsed ? "w-12" : "w-[300px]"
      } bg-white border-r border-gray-200 h-full flex flex-col transition-all duration-300 shadow-sm relative z-20`;

  return (
    <div className={panelClass}>
      {isCollapsed ? (
        /* Collapsed View */
        <div
          className={`flex justify-center items-center ${
            isMobile
              ? "h-full w-full cursor-pointer hover:bg-gray-50"
              : "p-2 border-b bg-gray-50"
          }`}
          onClick={isMobile ? () => setIsCollapsed(false) : undefined}
        >
          {isMobile ? (
            <ChevronUp size={20} className="text-gray-500" />
          ) : (
            <Button
              type="text"
              size="small"
              icon={<ChevronRight size={16} />}
              onClick={() => setIsCollapsed(false)}
              title="Mở rộng"
              className="hover:bg-gray-200"
            />
          )}
        </div>
      ) : (
        /* Expanded View */
        <>
          <div className="p-3 border-b bg-gray-50 flex justify-between items-center">
            <div className="flex items-center gap-2">
              {!isMobile && (
                <Button
                  type="text"
                  size="small"
                  icon={<ChevronLeft size={16} />}
                  onClick={() => setIsCollapsed(true)}
                  title="Thu gọn"
                  className="hover:bg-gray-200"
                />
              )}
              {isMobile && (
                <Button
                  type="text"
                  size="small"
                  icon={<ChevronDown size={16} />}
                  onClick={() => setIsCollapsed(true)}
                  title="Thu gọn"
                  className="hover:bg-gray-200"
                />
              )}
              <span className="font-semibold text-sm text-gray-700">
                {hasSelection ? "Settings" : "Components"}
              </span>
            </div>
          </div>

          {/* Content Area */}
          <div className="flex-1 overflow-hidden">
            {hasSelection ? <SettingsView /> : <ComponentItems />}
          </div>
        </>
      )}
    </div>
  );
};
export default UnifiedLeftPanel;
