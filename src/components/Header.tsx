import React from "react";
import { Layout, Breadcrumb, Button, Badge, Avatar } from "antd";
import { Bell, HelpCircle, User } from "lucide-react";

const { Header: AntHeader } = Layout;

const Header: React.FC = () => {
  return (
    <AntHeader className="bg-bg-header px-6 h-auto">
      {/* Top Row */}
      <div className="flex items-center justify-between py-2">
        {/* Left Side - Breadcrumb */}
        <Breadcrumb
          items={[
            {
              title: <span className="text-white/80">Trang chủ</span>,
            },
          ]}
          separator={<span className="text-white/60">/</span>}
        />

        {/* Right Side - Icons */}
        <div className="flex items-center gap-4">
          <Badge dot>
            <Bell size={20} color="#fff" className="cursor-pointer" />
          </Badge>
          <HelpCircle size={20} color="#fff" className="cursor-pointer" />
          <Button
            type="primary"
            className="bg-accent-pink border-none rounded-button font-medium"
          >
            🎁 Nâng cấp tài khoản
          </Button>
          <Avatar
            size={32}
            icon={<User size={16} />}
            className="bg-white/20 cursor-pointer"
          />
        </div>
      </div>
    </AntHeader>
  );
};

export default Header;
