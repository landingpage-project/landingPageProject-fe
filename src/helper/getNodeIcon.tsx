import {
  LayoutTemplate,
  Box,
  Type,
  MousePointer2,
  Image as ImageIcon,
  Star,
  Circle,
  Video,
  FileQuestion,
  File,
  Heading,
} from "lucide-react";

export const getNodeIcon = (name: string) => {
  const props = { size: 14, className: "mr-2" };

  switch (name) {
    case "Page":
      return <File {...props} />;
    case "Section":
      return <LayoutTemplate {...props} />;
    case "Container":
      return <Box {...props} />;
    case "Text":
      return <Type {...props} />;
    case "Title":
      return <Heading {...props} />;
    case "Button":
      return <MousePointer2 {...props} />;
    case "Image":
      return <ImageIcon {...props} />;
    case "Shape":
      return <Circle {...props} />;
    case "Icon":
      return <Star {...props} />;
    case "Video":
      return <Video {...props} />;
    default:
      return <FileQuestion {...props} />;
  }
};
