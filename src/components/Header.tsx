import React from "react";
import {
  Layout,
  Breadcrumb,
  Button,
  Badge,
  Avatar,
  Dropdown,
  type MenuProps,
  message,
} from "antd";
import { Menu as MenuIcon, Bell, HelpCircle, User, LogOut } from "lucide-react";
import { useAuthStore } from "../stores/useAuthStore";
import { authApi } from "../apis/authApi";
import { useNavigate } from "react-router-dom";

const { Header: AntHeader } = Layout;

interface HeaderProps {
  onMenuClick?: () => void;
}

const Header: React.FC<HeaderProps> = ({ onMenuClick }) => {
  const logout = useAuthStore((state) => state.logout);
  const user = useAuthStore((state) => state.user);
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await authApi.logout();
      logout();
      message.success("Đăng xuât thành công");
      navigate("/auth/login");
    } catch (error) {
      console.error("Logout failed", error);
      message.error("Đăng xuất thất bại");
    }
  };

  const items: MenuProps["items"] = [
    {
      key: "user-info",
      label: (
        <div className="flex flex-col cursor-default">
          <span className="font-semibold text-gray-800">
            {user?.profile?.fullName || "Người dùng"}
          </span>
          <span className="text-xs text-gray-500">
            {user?.email || "user@example.com"}
          </span>
        </div>
      ),
      disabled: true,
      style: { cursor: "default", opacity: 1 },
    },
    {
      type: "divider",
    },
    {
      key: "profile",
      label: "Hồ sơ cá nhân",
      icon: <User size={16} />,
      onClick: () => {
        navigate("/sales/profile");
      },
    },
    {
      type: "divider",
    },
    {
      key: "logout",
      label: "Đăng xuất",
      icon: <LogOut size={16} />,
      danger: true,
      onClick: handleLogout,
    },
  ];

  return (
    <AntHeader className="bg-bg-header px-4 md:px-6 h-auto sticky top-0 z-10 w-full shadow-sm">
      {/* Top Row */}
      <div className="flex items-center justify-between py-2">
        {/* Left Side: Hamburger (Mobile) + Breadcrumb */}
        <div className="flex items-center gap-4">
          <Button
            type="text"
            icon={<MenuIcon size={24} color="#fff" />}
            onClick={onMenuClick}
            className="lg:hidden flex items-center justify-center"
          />
          <Breadcrumb
            className="hidden lg:block" // Hide breadcrumb on mobile if tight space
            items={[
              {
                title: <span className="text-white/80">Trang chủ</span>,
              },
            ]}
            separator={<span className="text-white/60">/</span>}
          />
          {/* Mobile Logo Text if needed */}
          <span className="lg:hidden text-white font-bold text-base leading-tight">
            PageBuilder
          </span>
        </div>

        {/* Right Side - Icons */}
        <div className="flex items-center gap-4">
          {useAuthStore((state) => state.isAuthenticated) ? (
            <>
              <Badge dot className="flex items-center">
                <Bell size={20} color="#fff" className="cursor-pointer" />
              </Badge>
              <HelpCircle
                size={20}
                color="#fff"
                className="cursor-pointer hidden lg:block" // Hide Help on mobile
              />
              <Button
                type="primary"
                className="bg-accent-pink rounded-button font-medium hidden lg:inline-flex" // Hide on mobile
              >
                🎁 Nâng cấp tài khoản
              </Button>
              <Dropdown
                trigger={["click"]}
                menu={{ items }}
                placement="bottomRight"
                arrow
              >
                <Avatar
                  size={32}
                  src={user?.profile?.avatarUrl}
                  icon={!user?.profile?.avatarUrl && <User size={16} />}
                  className="bg-white/20 cursor-pointer"
                />
              </Dropdown>
            </>
          ) : (
            <div className="flex items-center gap-2 md:gap-3">
              <Button
                ghost
                className="text-white border border-solid border-white/40 hover:!text-white hover:!border-white hover:!bg-white/10 font-medium px-3 text-xs h-8 md:text-sm md:px-6 md:h-9 lg:px-6 lg:h-10"
                onClick={() => navigate("/auth/register")}
              >
                Đăng ký
              </Button>
              <Button
                type="primary"
                className="bg-white text-blue-600 hover:!bg-gray-100 hover:!text-blue-600 font-bold shadow-lg shadow-blue-900/20 px-3 text-xs h-8 md:text-sm md:px-6 md:h-9 lg:px-6 lg:h-10"
                onClick={() => navigate("/auth/login")}
              >
                Đăng nhập
              </Button>
            </div>
          )}
        </div>
      </div>
    </AntHeader>
  );
};

export default Header;
