import { useEffect, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import { message, Spin, Result, Button } from "antd";

import * as DefaultTools from "../../modules/EditorCore/components";
import { EditorCore } from "../../modules/EditorCore";
import projectApi from "../../apis/projectApi";
import { userApi } from "../../apis/userApi";
import { useSubdomain } from "../../hooks/useSubdomain";

const ViewPage = () => {
  const { id } = useParams(); // lấy id
  const subdomain = useSubdomain(); // lấy subdomain

  const [searchParams] = useSearchParams();
  const refUsername = searchParams.get("ref");

  const [designData, setDesignData] = useState<string | null>(null);
  const [userData, setUserData] = useState<any>(null); // Re-added userData state
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (id) {
      fetchData();
    } else {
      setLoading(false);
    }
  }, [id, refUsername, subdomain]);

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      // xác định định danh
      const indentifier = subdomain || id;

      if (!indentifier) {
        setError("Không tìm thấy dự án");
        return;
      }

      // call api logic
      let projectRes: any;

      if (subdomain) {
        // PUBLIC VIEW (subdomain) -> Public API
        projectRes = await projectApi.getPublicProjectDetail(subdomain);
      } else {
        // PREVIEW MODE (id) -> Auth API (Owner only)
        projectRes = await projectApi.getProjectDetail(id as string);
      }

      if (!projectRes?.success || !projectRes?.data) {
        setError("Không tìm thấy dự án hoặc bạn không có quyền truy cập");
        return;
      }

      // Nếu xem qua Subdomain (Live) -> Ưu tiên lấy publishedDesignData
      // Nếu xem qua Preview (ID) -> Ưu tiên lấy draftDesignData (hoặc published nếu không có draft)
      let svData;
      if (subdomain) {
        svData = projectRes.data.publishedDesignData;
        if (!svData) {
          setError("Trang web này đang bảo trì hoặc chưa xuất bản.");
          return;
        }
      } else {
        svData =
          projectRes.data.draftDesignData ||
          projectRes.data.publishedDesignData;
      }

      const dataString =
        typeof svData === "object" ? JSON.stringify(svData) : svData;
      setDesignData(dataString);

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
            !subdomain && (
              <Button type="primary" href="/">
                Về trang chủ
              </Button>
            )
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
