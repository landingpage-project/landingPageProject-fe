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
  const mockSaleData = {
    user: {
      name: "Nguyễn Văn Sale",
      phone: "0999.888.777",
      email: "sale.vip@bds.com",
      zalo: "https://zalo.me/0999888777",
      avatar: "https://i.pravatar.cc/150?u=sale",
    },
    project: {
      name: "Vinhomes Ocean Park",
      code: "VHOP-01",
    },
  };
  return (
    <>
      <Routes>
        <Route
          path="/editor/:id"
          element={<EditorPage userData={mockSaleData} />}
        />

        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />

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
