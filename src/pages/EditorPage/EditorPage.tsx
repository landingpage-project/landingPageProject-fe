// import component from libs
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { message, Spin } from "antd";

// core component
import { EditorCore } from "../../modules/EditorCore";

// import apis
import projectApi from "../../apis/projectApi";

// import module tools
import * as DefaultTools from "../../modules/EditorCore/components";

// import context
import { DataProvider } from "../../modules/EditorCore/contexts/DataContext";

interface EditorPageProps {
  userData?: any;
  enabled?: boolean; // Cho phép override chế độ edit/view từ props
}

const EditorPage = ({ userData, enabled = true }: EditorPageProps) => {
  const { id } = useParams();

  // state quản lí dữ liệu thiết kế
  const [designData, setDesignData] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(!!id);

  // fetch dữ liệu
  useEffect(() => {
    if (id) {
      const fetchProject = async () => {
        setIsLoading(true);
        try {
          const res: any = await projectApi.getProjectDetail(id);
          if (res.success && res.data) {
            const svData = res.data.designData;
            // Xử lý chuẩn hóa dữ liệu (string/object)
            if (svData) {
              const dataString =
                typeof svData === "object" ? JSON.stringify(svData) : svData;
              setDesignData(dataString);
            }
          }
        } catch (error) {
          console.error("Failed to fetch project detail", error);
        } finally {
          setIsLoading(false);
        }
      };
      fetchProject();
    } else {
      setIsLoading(false);
    }
  }, [id]);

  // hàm lưu dữ liệu
  const handleSave = async (jsonString: string) => {
    if (!id) return;
    try {
      // Gọi API update project
      console.log("Saving data...", jsonString);
      await projectApi.updateProject(id, { designData: jsonString });
      message.success("Lưu thiết kế thành công");
    } catch (error) {
      console.error("Failed to save project", error);
      message.error("Lưu thiết kế thất bại");
    }
  };

  if (isLoading || !userData) {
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

  // ---- RENDER EDITOR CORE ---- //
  return (
    <DataProvider initialData={userData}>
      <EditorCore
        // dữ liệu
        json={designData}
        // hành động
        onSave={handleSave}
        // cấu hình
        enabledComponents={DefaultTools}
        config={{
          showSidebar: enabled,
          showTopbar: enabled,
        }}
      />
    </DataProvider>
  );
};
export default EditorPage;
