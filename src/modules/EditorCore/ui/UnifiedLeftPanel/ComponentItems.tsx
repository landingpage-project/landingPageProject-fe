import React, { useEffect, useState } from "react";
import { Element, useEditor } from "@craftjs/core";
import {
  LayoutTemplate,
  Type,
  Video,
  MousePointer2,
  Image as ImageIcon,
  Heading,
  Star,
  Circle,
  Square,
  Table as TableIcon,
  Columns,
  Rows,
  LayoutGrid,
  Box,
  Search,
  ChevronDown,
} from "lucide-react";

// Import các Tools của bạn (Giữ nguyên)
import { Button } from "../../components/Button/Button";
import { Text } from "../../components/Text/Text";
import { Image as ImageComp } from "../../components/Image/Image";
import { Icon as IconComp } from "../../components/Icon/Icon";
import { Section } from "../../components/Section/Section";
import { Title } from "../../components/Title/Title";
import { Video as VideoComp } from "../../components/Video/Video";
import { Shape } from "../../components/Shape/Shape";
import { Modal } from "../../components/Modal/Modal";
import { Container } from "../../components/Container/Container";
import { Table as TableComp } from "../../components/Table/Table";

interface ComponentItemProps {
  icon: React.ElementType;
  label: string;
  component?: React.ReactElement;
  onClick?: () => void;
}

const ComponentCard = ({
  icon: Icon,
  label,
  component,
  onClick,
}: ComponentItemProps) => {
  const { connectors } = useEditor();

  return (
    <div
      ref={(ref) => {
        if (ref && component) {
          connectors.create(ref, component);
        }
      }}
      onClick={onClick}
      className="
        group flex flex-col items-center justify-center 
        aspect-square 
        bg-white border border-gray-200 rounded-md shadow-sm
        cursor-grab active:cursor-grabbing
        transition-all duration-200 ease-in-out
        hover:border-blue-500 hover:shadow-md hover:-translate-y-0.5
      "
    >
      <div className="mb-2 p-2 bg-gray-50 rounded-full group-hover:bg-blue-50 transition-colors">
        <Icon
          size={20}
          strokeWidth={1.5} // Nét mảnh cho sang
          className="text-gray-600 group-hover:text-blue-600 transition-colors"
        />
      </div>
      <span className="text-[11px] font-medium text-gray-600 group-hover:text-blue-600 text-center leading-tight px-1">
        {label}
      </span>
    </div>
  );
};

interface CategorySectionProps {
  title: string;
  children: React.ReactNode;
  initOpen?: boolean;
  forceOpen?: boolean;
}

// --- CATEGORY COMPONENT ---
const CategorySection = ({
  title,
  children,
  initOpen = true,
  forceOpen = false,
}: CategorySectionProps) => {
  const [isOpen, setIsOpen] = useState(initOpen);

  // logic open khi search
  useEffect(() => {
    if (forceOpen) {
      setIsOpen(true);
    }
  }, [forceOpen]);
  return (
    <div className="mb-2">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between py-2 px-1 mb-2 group focus:outline-none select-none"
      >
        <div className="flex items-center flex-1">
          <span className="text-xs font-bold text-gray-800 uppercase tracking-wider group-hover:text-blue-600 transition-colors">
            {title}
          </span>
          <div className="ml-3 h-px bg-gray-200 flex-grow group-hover:bg-blue-100 transition-colors"></div>
        </div>

        {/* Icon mũi tên xoay */}
        <ChevronDown
          size={14}
          className={`text-gray-400 ml-2 transition-transform duration-300 ease-in-out ${
            isOpen ? "rotate-0" : "-rotate-90"
          }`}
        />
      </button>

      <div
        className={`
            grid grid-cols-4 md:grid-cols-3 gap-3 overflow-hidden transition-all duration-300 ease-in-out origin-top
            ${
              isOpen
                ? "max-h-[1000px] opacity-100 mb-4"
                : "max-h-0 opacity-0 mb-0"
            }
        `}
      >
        {children}
      </div>
    </div>
  );
};

const ComponentItems = () => {
  const { actions, query } = useEditor();
  const [searchTerm, setSearchTerm] = useState("");

  // kiểm tra xem có đang search
  const isSearching = searchTerm.length > 0;

  const handleAddSection = () => {
    const sectionNode = query.createNode(
      <Element
        is={Section}
        canvas
        padding={40}
        height={400}
        background="#ffffff"
      />
    );
    if (sectionNode) actions.add(sectionNode, "ROOT");
  };

  // --- DATAS ---
  const layoutItems = [
    { label: "Section", icon: LayoutTemplate, onClick: handleAddSection },
    {
      label: "Container",
      icon: Box,
      component: (
        <Element
          is={Container}
          canvas
          style={{
            default: {
              padding: 20,
              width: "100%",
              height: "150px",
              display: "block",
              backgroundColor: "#f5f5f5",
              borderStyle: "dashed",
              borderWidth: 1,
              borderColor: "#ccc",
            },
          }}
        />
      ),
    },
    // {
    //   label: "Row (Flex)",
    //   icon: Columns,
    //   component: (
    //     <Element
    //       is={Container}
    //       canvas
    //       style={{
    //         default: {
    //           padding: 20,
    //           width: "100%",
    //           minHeight: "100px",
    //           display: "flex",
    //           flexDirection: "row",
    //           gap: 20,
    //           alignItems: "center",
    //           justifyContent: "flex-start",
    //           borderStyle: "dashed",
    //           borderWidth: 1,
    //           borderColor: "#ccc",
    //         },
    //       }}
    //     />
    //   ),
    // },
    // {
    //   label: "Col (Flex)",
    //   icon: Rows,
    //   component: (
    //     <Element
    //       is={Container}
    //       canvas
    //       style={{
    //         default: {
    //           padding: 20,
    //           width: "100%",
    //           minHeight: "100px",
    //           display: "flex",
    //           flexDirection: "column",
    //           gap: 20,
    //           alignItems: "flex-start",
    //           justifyContent: "flex-start",
    //           borderStyle: "dashed",
    //           borderWidth: 1,
    //           borderColor: "#ccc",
    //         },
    //       }}
    //     />
    //   ),
    // },
    // {
    //   label: "Grid",
    //   icon: LayoutGrid,
    //   component: (
    //     <Element
    //       is={Container}
    //       canvas
    //       style={{
    //         default: {
    //           padding: 20,
    //           width: "100%",
    //           minHeight: "150px",
    //           display: "grid",
    //           gridTemplateColumns: "repeat(2, 1fr)",
    //           gap: 20,
    //           borderStyle: "dashed",
    //           borderWidth: 1,
    //           borderColor: "#ccc",
    //         },
    //       }}
    //     />
    //   ),
    // },
  ];

  const basicItems = [
    {
      label: "Heading",
      icon: Heading,
      component: <Title content={{ text: "Tiêu đề" }} isNew={true} />,
    },
    {
      label: "Text Editor",
      icon: Type,
      component: <Text content={{ text: "Văn bản" }} isNew={true} />,
    },
    {
      label: "Button",
      icon: MousePointer2,
      component: <Button content={{ text: "Nút bấm" }} isNew={true} />,
    },
    {
      label: "Image",
      icon: ImageIcon,
      component: <ImageComp content={{ src: "" }} isNew={true} />,
    },
    { label: "Video", icon: Video, component: <VideoComp isNew={true} /> },
    { label: "Shape", icon: Circle, component: <Shape isNew={true} /> },
    { label: "Icon", icon: Star, component: <IconComp isNew={true} /> },
  ];

  const advancedItems = [
    { label: "Table", icon: TableIcon, component: <TableComp /> },
    {
      label: "Modal",
      icon: Square,
      component: (
        <Element is={Modal} canvas>
          <Element
            is={Container}
            canvas
            style={{ default: { padding: 24 } }}
            layout={{ width: "100%" }}
            custom={{ displayName: "Modal Body" }}
          >
            <Element
              is={Text}
              content={{ text: "Nhập nội dung thông báo..." }}
              style={{ default: { position: "relative" } }}
            />
          </Element>
          <Element
            is={Container}
            canvas
            style={{
              default: {
                padding: 0,
                backgroundColor: "#fafafa",
                display: "flex",
                justifyContent: "flex-end",
                alignItems: "center",
                gap: "10px",
              },
            }}
            layout={{ width: "100%", height: "auto" }}
            custom={{ displayName: "Modal Footer" }}
          >
            <Element
              is={Button}
              content={{ text: "Hủy" }}
              style={{
                default: {
                  variant: "outline",
                  backgroundColor: "#fff",
                  color: "#333",
                  borderRadius: { tl: 4, tr: 4, bl: 4, br: 4 },
                },
              }}
              canvas
            />
            <Element is={Button} content={{ text: "Đồng ý" }} canvas />
          </Element>
        </Element>
      ),
    },
  ];

  // logic lọc item theo search
  const filterItems = (items: any[]) =>
    items.filter((i) =>
      i.label.toLowerCase().includes(searchTerm.toLowerCase())
    );

  return (
    <div className="flex flex-col h-full bg-[#f8f9fa]">
      <div className="p-4 sticky top-0 bg-[#f8f9fa] z-10">
        <div className="relative">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            size={16}
          />
          <input
            type="text"
            placeholder="Search widget..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-gray-200 rounded-md focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 shadow-sm transition-all"
          />
        </div>
      </div>

      {/* --- WIDGET LIST --- */}
      <div className="flex-1 overflow-y-auto px-4 pb-4 scrollbar-thin scrollbar-thumb-gray-300 [scrollbar-gutter:stable]">
        {filterItems(layoutItems).length > 0 && (
          <CategorySection title="Layout" forceOpen={isSearching}>
            {filterItems(layoutItems).map((item, idx) => (
              <ComponentCard key={idx} {...item} />
            ))}
          </CategorySection>
        )}

        {filterItems(basicItems).length > 0 && (
          <CategorySection title="Basic" forceOpen={isSearching}>
            {filterItems(basicItems).map((item, idx) => (
              <ComponentCard key={idx} {...item} />
            ))}
          </CategorySection>
        )}

        {filterItems(advancedItems).length > 0 && (
          <CategorySection title="Advanced" forceOpen={isSearching}>
            {filterItems(advancedItems).map((item, idx) => (
              <ComponentCard key={idx} {...item} />
            ))}
          </CategorySection>
        )}

        {/* empty state khi search ko ra */}
        {filterItems([...layoutItems, ...basicItems, ...advancedItems])
          .length === 0 && (
          <div className="text-center text-gray-400 text-sm mt-10">
            No widgets found.
          </div>
        )}
      </div>
    </div>
  );
};

export default ComponentItems;
