import { Form, Layout } from "antd";
import { Routes, Route, Navigate, Outlet } from "react-router-dom"; // Nhớ import Outlet
import { ToastContainer } from "react-toastify";

// components
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";

// pages
import Pages from "./pages/Landingpage/Pages";
import Home from "./pages/Home/Home";
import Templates from "./pages/Landingpage/Templates";
import Email from "./pages/Landingpage/Email";
import Label from "./pages/Landingpage/Label";
import Leads from "./pages/Lead/Leads";
import Resources from "./pages/Resources/Resources";
import Setting from "./pages/SettingPage/Setting";
import Tags from "./pages/Landingpage/Tags";
import EditorPage from "./pages/EditorPage/EditorPage"; // Import trang Editor của bạn
// import ViewPage from "./pages/ViewPage/ViewPage"; // Import trang View
import SalesProfile from "./pages/Sales/SalesProfile";
import SalesProjects from "./pages/Sales/SalesProjects";
import Login from "./pages/Auth/Login";
import Register from "./pages/Auth/Register";
import { useAuthStore } from "./stores/useAuthStore";
import ViewPage from "./pages/ViewPage/ViewPage";

const { Content } = Layout;

// Tạo Component Layout chính (Chứa Sidebar + Header)
const MainLayout = () => {
  return (
    <Layout className="min-h-screen">
      <Sidebar />
      <Layout className="ml-sidebar">
        <Header />
        <Content
          className="bg-content min-h-screen"
          style={{
            minHeight: "calc(100vh - 64px)",
          }}
        >
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
};

function App() {
  const { user } = useAuthStore();

  const mockSaleData = {
    // thông tin khách hàng
    user: {
      name: user?.profile?.fullName || user?.username || "Tên Sale",
      position: user?.position || "Chức vụ",
      phone: user?.profile?.phoneNumber || "",
      email: user?.email || "",
      website: user?.profile?.websiteUrl || "",
      avatar: user?.profile?.avatarUrl || "https://i.pravatar.cc/150?u=sale",
    },
    // thông tin về dự án
    project: {
      name: "Vinhomes Ocean Park 3",
      address: "Văn Giang, Hưng Yên",

      code: "VHOP3-CL-01",

      virtual_tour: "https://360.vinhomes.vn/ocean-park",
    },
    // thông tin về thanh toán
    payment: {
      bank_name: "Techcombank",
      bank_owner: "CONG TY CP VINHOMES",

      account_number: "19033333333333",

      transfer_content: "CK COC VHOP3-CL-01",
    },
  };
  return (
    <>
      <Routes>
        {/* view routes */}
        <Route path="/view/:id" element={<ViewPage />}></Route>

        {/* auth routes */}
        <Route path="/auth/login" element={<Login />} />
        <Route path="/auth/register" element={<Register />} />
        <Route
          path="/editor/:id"
          element={<EditorPage userData={mockSaleData} />}
        />

        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />

          {/* Sales Routes */}
          <Route path="/sales/profile" element={<SalesProfile />} />
          <Route path="/sales/projects" element={<SalesProjects />} />

          {/* Landing Pages Routes */}
          <Route
            path="/landing-pages"
            element={<Navigate to="/landing-pages/pages" replace />}
          />
          <Route path="/landing-pages/pages" element={<Pages />} />
          <Route path="/landing-pages/templates" element={<Templates />} />
          <Route path="/landing-pages/form-config" element={<Form />} />
          <Route path="/landing-pages/tags" element={<Tags />} />
          <Route path="/landing-pages/email" element={<Email />} />
          <Route path="/landing-pages/data-labels" element={<Label />} />

          {/* Other Routes */}
          <Route path="/leads" element={<Leads />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/settings" element={<Setting />} />
        </Route>
      </Routes>

      <ToastContainer position="top-right" autoClose={1500} />
    </>
  );
}

export default App;
