import { Element, useEditor } from "@craftjs/core";
import { Button } from "../../Tools/Button/Button";
import { Text } from "../../Tools/Text/Text";
import { Image as ImageComp } from "../../Tools/Image/Image";
import { Icon as IconComp } from "../../Tools/Icon/Icon";
import { Section } from "../../Tools/Section/Section";
import { Title } from "../../Tools/Title/Title";
import { Video as VideoComp } from "../../Tools/Video/Video";
import { Shape } from "../../Tools/Shape/Shape";
import { Modal } from "../../Tools/Modal/Modal";
import { Container } from "../../Tools/Container/Container";
import { Table as TableComp } from "../../Tools/Table/Table";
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
} from "lucide-react";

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
      className="flex flex-col items-center justify-center p-3 border border-gray-200 rounded-lg hover:border-gray-400 hover:bg-gray-50 cursor-pointer transition-all group"
    >
      <Icon
        size={24}
        className="text-gray-600 group-hover:text-gray-700 mb-1"
      />
      <span className="text-xs text-gray-600 group-hover:text-gray-700 font-medium">
        {label}
      </span>
    </div>
  );
};

const ComponentItems = () => {
  const { actions, query } = useEditor();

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

    if (sectionNode) {
      actions.add(sectionNode, "ROOT");
    }
  };

  return (
    <div className="h-full overflow-y-auto p-4">
      <div className="grid grid-cols-3 gap-3">
        <ComponentCard
          icon={LayoutTemplate}
          label="Section"
          onClick={handleAddSection}
        />
        <ComponentCard
          icon={Heading}
          label="Title"
          component={<Title content={{ text: "Tiêu đề" }} isNew={true} />}
        />
        <ComponentCard
          icon={Type}
          label="Text"
          component={<Text content={{ text: "Văn bản" }} isNew={true} />}
        />
        <ComponentCard
          icon={MousePointer2}
          label="Button"
          component={<Button content={{ text: "Nút bấm" }} isNew={true} />}
        />
        <ComponentCard
          icon={ImageIcon}
          label="Image"
          component={<ImageComp content={{ src: "" }} isNew={true} />}
        />
        <ComponentCard
          icon={Circle}
          label="Shape"
          component={<Shape isNew={true} />}
        />
        <ComponentCard
          icon={Star}
          label="Icon"
          component={<IconComp isNew={true} />}
        />
        <ComponentCard
          icon={Video}
          label="Video"
          component={<VideoComp isNew={true} />}
        />
        <ComponentCard
          icon={TableIcon}
          label="Table"
          component={<TableComp />}
        />
        <ComponentCard
          icon={Square}
          label="Modal"
          component={
            <Element is={Modal} canvas>
              <Element
                is={Container}
                canvas
                style={{
                  default: {
                    padding: 24,
                  },
                }}
                layout={{ width: "100%" }}
                custom={{ displayName: "Modal Body" }}
              >
                <Element
                  is={Text}
                  content={{ text: "Nhập nội dung thông báo tại đây..." }}
                  style={{
                    default: {
                      position: "relative",
                    },
                  }}
                />
              </Element>
              <Element
                is={Container}
                canvas
                style={{
                  default: {
                    padding: 0,
                    backgroundColor: "#fafafa",
                    border: "0px solid #eee",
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
                      fontFamily: "Inter, sans-serif",
                      fontSize: 16,
                      fontWeight: "Medium",
                      variant: "outline",
                      backgroundColor: "#ffffff",
                      color: "#333",
                      verticalAlign: "center",
                      textAlign: "center",
                      borderRadius: { tl: 4, tr: 4, bl: 4, br: 4 },
                    },
                  }}
                  canvas
                />
                <Element is={Button} content={{ text: "Đồng ý" }} canvas />
              </Element>
            </Element>
          }
        />
      </div>
    </div>
  );
};

export default ComponentItems;
