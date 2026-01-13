import { useEffect, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import { message, Spin, Result, Button } from "antd";
import { EditorCore } from "../../modules/EditorCore";
import projectApi from "../../apis/projectApi";
import { userApi } from "../../apis/userApi";
import * as DefaultTools from "../../modules/EditorCore/components";

const ViewPage = () => {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const refUsername = searchParams.get("ref");

  const [designData, setDesignData] = useState<string | null>(null);
  const [userData, setUserData] = useState<any>(null); // Re-added userData state
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (id) {
      fetchData();
    }
  }, [id, refUsername]);

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      // 1. Fetch Project Data
      const projectRes: any = await projectApi.getPublicProjectDetail(id!);
      if (!projectRes.success || !projectRes.data) {
        setError("Không tìm thấy dự án");
        return;
      }

      // Use published data, fallback to draft if not found (or legacy data if needed)
      const svData =
        projectRes.data.publishedDesignData || projectRes.data.draftDesignData;
      if (svData) {
        const dataString =
          typeof svData === "object" ? JSON.stringify(svData) : svData;
        setDesignData(dataString);
      }

      // 2. Fetch Sales Profile (if ref exists)
      let saleProfile = null;
      if (refUsername) {
        try {
          const userRes: any = await userApi.getPublicProfile(refUsername);
          if (userRes.success && userRes.data) {
            saleProfile = userRes.data;
          }
        } catch (err) {
          console.warn("Failed to fetch sales profile", err);
        }
      }

      // 3. Construct userData for variable replacement (Matching App.tsx structure)
      const user = {
        name: saleProfile?.profile?.fullName || "Tên Sale",
        position: saleProfile?.position || "Chức vụ",
        phone: saleProfile?.profile?.phoneNumber || "",
        email: saleProfile?.email || "",
        website: saleProfile?.profile?.websiteUrl || "",
        avatar:
          saleProfile?.profile?.avatarUrl || "https://via.placeholder.com/150",
        zalo: saleProfile?.profile?.zaloLink || "",
      };

      setUserData({
        user: user,
        project: projectRes.data,
      });
    } catch (err) {
      console.error("ViewPage Error:", err);
      setError("Có lỗi xảy ra khi tải trang");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-gray-50">
        <Spin size="large" tip="Đang tải trang..." />
      </div>
    );
  }

  if (error) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-gray-50">
        <Result
          status="404"
          title="Oops!"
          subTitle={error}
          extra={
            <Button type="primary" href="/">
              Về trang chủ
            </Button>
          }
        />
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-white">
      <EditorCore
        json={designData}
        enabled={false}
        enabledComponents={DefaultTools}
        config={{
          showSidebar: false,
          showTopbar: false,
        }}
        userData={userData}
      />
    </div>
  );
};

export default ViewPage;
