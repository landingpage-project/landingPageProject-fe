import { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import { Typography } from "antd";

const { Text } = Typography;

interface SettingsSectionProps {
  title: string;
  icon?: React.ReactNode;
  defaultExpanded?: boolean;
  children: React.ReactNode;
}

export const SettingsSection = ({
  title,
  icon,
  defaultExpanded = true,
  children,
}: SettingsSectionProps) => {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);

  return (
    <div className="mb-2 border border-gray-200 rounded-lg overflow-hidden">
      {/* Header */}
      <div
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex items-center justify-between p-3 bg-gray-50/50 hover:bg-gray-100/80 cursor-pointer transition-colors border-b border-gray-100"
      >
        <div className="flex items-center gap-2">
          {icon && <span className="text-gray-500">{icon}</span>}
          <Text className="text-sm font-medium text-gray-700">{title}</Text>
        </div>
        <div className="text-gray-400">
          {isExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
        </div>
      </div>

      {/* Content */}
      <div
        className={`overflow-hidden transition-all duration-200 ease-in-out ${
          isExpanded ? "max-h-[2000px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="p-3 bg-white space-y-5">{children}</div>
      </div>
    </div>
  );
};
