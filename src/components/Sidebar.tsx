import React from "react";
import { Menu } from "antd";
import { useLocation, useNavigate } from "react-router-dom";

import { subMenuItems, mainMenuItems } from "../assets/data";
import { useAuthStore } from "../stores/useAuthStore";
import SubLandingPage from "../components/SubMenu/SubLandingPage";

interface SidebarProps {
  isMobile?: boolean;
  onClose?: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isMobile, onClose }) => {
  const { user } = useAuthStore();
  const location = useLocation();
  const navigate = useNavigate();
  const isLandingPagesActive = location.pathname.startsWith("/landing-pages");
  const isLeadsActive = location.pathname.startsWith("/leads");
  const isResourcesActive = location.pathname.startsWith("/resources");

  // lọc item sidebar dựa vào role user
  const filteredItems = mainMenuItems.filter((item) => {
    if (!item.roles) return true;
    return item.roles.includes(user?.role || "");
  });

  // Map of parent routes to their default child routes
  const menuRedirects: Record<string, string> = {
    "/landing-pages": "/landing-pages/pages",
    // "/leads": "/leads/all",
    // "/resources": "/resources/images",
  };

  const handleMenuClick = ({ key }: { key: string }) => {
    // Check if this menu has a default redirect
    const redirectTo = menuRedirects[key];
    if (redirectTo) {
      navigate(redirectTo);
    } else {
      navigate(key);
    }
    // Close sidebar on mobile after click
    if (isMobile && onClose) {
      onClose();
    }
  };

  const getSelectedKeys = () => {
    const keys = [location.pathname];

    if (isLandingPagesActive) {
      keys.push("/landing-pages");
    }
    if (isLeadsActive) {
      keys.push("/leads");
    }
    if (isResourcesActive) {
      keys.push("/resources");
    }

    return keys;
  };

  return (
    <div
      className={`w-sidebar bg-bg-sidebar border-r border-border-default h-screen ${
        isMobile ? "" : "fixed left-0 top-0 bottom-0"
      } overflow-auto`}
    >
      {/* Logo Section */}
      <div className="h-15 flex items-center px-4 border-b border-border-default bg-white">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 bg-gradient-primary rounded-logo flex items-center justify-center text-white text-lg font-bold shadow-primary-lg">
            L
          </div>
          <span className="text-base font-bold bg-gradient-primary bg-clip-text text-transparent">
            PageBuilder
          </span>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="py-2">
        <Menu
          mode="inline"
          selectedKeys={getSelectedKeys()}
          onClick={handleMenuClick}
          className="border-none bg-transparent"
          items={filteredItems}
        />
      </div>

      {/* Sub Navigation */}
      {isLandingPagesActive && (
        <SubLandingPage onClick={handleMenuClick} subMenuItems={subMenuItems} />
      )}
    </div>
  );
};

export default Sidebar;
