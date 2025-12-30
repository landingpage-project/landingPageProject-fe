import { Editor, Frame, Element, useEditor } from "@craftjs/core";

// Import Components
import { Topbar } from "../../components/Editor/TopBar";
import { UnifiedLeftPanel } from "../../components/Editor/UnifiedLeftPanel";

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

// import context
import { CursorProvider } from "../../contexts/CursorContext";
import { ModalProvider } from "../../contexts/ModalContext";
import { DeviceProvider, useDevice } from "../../contexts/DeviceContext";
import { DataProvider } from "../../contexts/DataContext";

const EditorLayout = () => {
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
              <Element is={Page} canvas>
                <Element is={Section} canvas></Element>
              </Element>
            </Frame>
            <MovableLayer />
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
}

const EditorPage = ({ userData, enabled = true }: EdiotrPageProps) => {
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
              <EditorLayout />
            </Editor>
          </DeviceProvider>
        </ModalProvider>
      </CursorProvider>
    </DataProvider>
  );
};
export default EditorPage;
