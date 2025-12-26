import { useEditor } from "@craftjs/core";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "antd";
import ComponentItems from "./ComponentItems";
import SettingsView from "./SettingsView";

const UnifiedLeftPanel = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const { selectedIds, activeNodeId } = useEditor((state) => {
    const ids = Array.from(state.events.selected);
    return {
      selectedIds: ids,
      activeNodeId: ids[0],
    };
  });

  const hasSelection = selectedIds.length > 0;

  return (
    <div
      className={`${
        isCollapsed ? "w-12" : "w-[300px]"
      } bg-white border-r border-gray-200 h-full flex flex-col transition-all duration-300 shadow-sm`}
    >
      {isCollapsed ? (
        /* Collapsed View */
        <div className="p-2 border-b bg-gray-50 flex justify-center items-center">
          <Button
            type="text"
            size="small"
            icon={<ChevronRight size={16} />}
            onClick={() => setIsCollapsed(false)}
            title="Mở rộng"
            className="hover:bg-gray-200"
          />
        </div>
      ) : (
        /* Expanded View */
        <>
          <div className="p-3 border-b bg-gray-50 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Button
                type="text"
                size="small"
                icon={<ChevronLeft size={16} />}
                onClick={() => setIsCollapsed(true)}
                title="Thu gọn"
                className="hover:bg-gray-200"
              />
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
export default UnifiedLeftPanel