// import component from libs
import { Editor, Frame, Element, useEditor } from "@craftjs/core";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Spin } from "antd";

// Import Editor Components
import { Topbar } from "../../components/Editor/TopBar";
import { UnifiedLeftPanel } from "../../components/Editor/UnifiedLeftPanel";
import { DataLoading } from "../../components/Editor/DataLoading";

// Import User Components (Resolver)
import { Container } from "../../components/Tools/Container/Container";
import { Button } from "../../components/Tools/Button/Button";
import { Text } from "../../components/Tools/Text/Text";
import { Image } from "../../components/Tools/Image/Image";
import { Icon } from "../../components/Tools/Icon/Icon";
import { Section } from "../../components/Tools/Section/Section";
import { Title } from "../../components/Tools/Title/Title";
import { Video } from "../../components/Tools/Video/Video";
import { Shape } from "../../components/Tools/Shape/Shape";
import { RenderNode } from "../../components/Editor/RenderNode";
import { EditorEvents } from "../../hooks/useHotKeys";
import { MovableLayer } from "../../components/Editor/MovableLayer";
import { Page } from "../../components/Tools/Page/Page";
import { Modal } from "../../components/Tools/Modal/Modal";
import { Table } from "../../components/Tools/Table/Table";

// import apis
import projectApi from "../../apis/projectApi";

// import context
import { CursorProvider } from "../../contexts/CursorContext";
import { ModalProvider } from "../../contexts/ModalContext";
import { DeviceProvider, useDevice } from "../../contexts/DeviceContext";
import { DataProvider } from "../../contexts/DataContext";

const EditorLayout = ({ hasData }: { hasData: boolean }) => {
  const { enabled } = useEditor((state) => ({
    enabled: state.options.enabled,
  }));
  const { device, setDevice } = useDevice();

  return (
    <div className="h-screen flex flex-col overflow-hidden bg-gray-100">
      <Topbar viewMode={device} setViewMode={setDevice} />
      <EditorEvents />

      <div className="flex flex-1 overflow-hidden h-full">
        {/* Unified Left Panel */}
        {enabled && <UnifiedLeftPanel />}

        {/* Canvas Area */}
        <div
          className={`flex-1 bg-gray-200 ${
            enabled ? "p-8" : "p-0"
          } overflow-auto flex justify-center relative transition-all duration-300`}
        >
          <div
            className={`
              craftjs-renderer bg-white shadow-2xl relative transition-all duration-300 ${
                device === "mobile"
                  ? "w-[375px] my-8 border-8 border-gray-800 rounded-[30px] overflow-hidden"
                  : "w-full"
              } ${enabled ? "min-h-[800px]" : "min-h-screen"}`}
          >
            <Frame>
              {/* Chỉ render nội dung mặc định nếu KHÔNG CÓ dữ liệu cũ */}
              {!hasData && (
                <Element is={Page} canvas>
                  <Element is={Section} canvas padding={40}>
                    <Text text="Chào mừng! Hãy kéo thả component vào đây." />
                  </Element>
                </Element>
              )}
            </Frame>
            {enabled && <MovableLayer />}
          </div>
        </div>
      </div>
    </div>
  );
};

interface EdiotrPageProps {
  userData?: any; // dữ liệu của sale truyền vào
  enabled?: boolean; // enable editor
  onSave?: (json: string) => void; // callback khi save
  designData?: string | null; // dữ liệu design (optional, if passed from parent)
}

const EditorPage = ({
  userData,
  enabled = true,
  designData: initialDesignData,
}: EdiotrPageProps) => {

  const { id } = useParams();

  const [designData, setDesignData] = useState<string | null>(
    initialDesignData || null
  );
  const [isLoading, setIsLoading] = useState<boolean>(
    !!id && !initialDesignData
  );

  useEffect(() => {
    // Chỉ fetch nếu có ID và chưa có dữ liệu ban đầu
    if (id && !initialDesignData) {
      const fetchProject = async () => {
        setIsLoading(true); // Bắt đầu load
        try {
          const res: any = await projectApi.getProjectDetail(id);
          if (res.success && res.data) {
            const svData = res.data.designData;

            if (svData) {
              const dataString =
                typeof svData === "object" ? JSON.stringify(svData) : svData;
              setDesignData(dataString);
            }
          }
        } catch (error) {
          console.error("Failed to fetch project detail", error);
        } finally {
          setIsLoading(false); // Kết thúc load dù thành công hay thất bại
        }
      };
      fetchProject();
    } else {
      setIsLoading(false); // Không có ID hoặc đã có data thì không cần load
    }
  }, [id, initialDesignData]);

  if (isLoading) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-gray-50">
        <div className="flex flex-col items-center gap-2">
          <Spin size="large" />
          <span className="text-gray-500 font-medium">
            Đang tải thiết kế...
          </span>
        </div>
      </div>
    );
  }

  return (
    <DataProvider initialData={userData}>
      <CursorProvider>
        <ModalProvider>
          <DeviceProvider>
            <Editor
              enabled={enabled}
              resolver={{
                Container,
                Button,
                Text,
                Image,
                Icon,
                Section,
                Title,
                Video,
                Shape,
                Page,
                Modal,
                Table,
              }}
              onRender={RenderNode}
            >
              <DataLoading json={designData} />
              <EditorLayout hasData={!!designData} />
            </Editor>
          </DeviceProvider>
        </ModalProvider>
      </CursorProvider>
    </DataProvider>
  );
};
export default EditorPage;
