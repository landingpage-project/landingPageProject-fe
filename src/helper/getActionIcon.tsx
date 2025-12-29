import { ExternalLink, MousePointer, Link, Zap, XCircle } from "lucide-react";
import type { ActionType } from "../utils/actionExecutor";

export const getActionIcon = (actionType: ActionType) => {
  switch (actionType) {
    case "navigate":
      return <ExternalLink size={14} />;
    case "scroll":
      return <MousePointer size={14} />;
    case "openModal":
      return <Link size={14} />;
    case "closeModal":
      return <XCircle size={14} />;
    case "custom":
      return <Zap size={14} />;
    default:
      return <Link size={14} />;
  }
};
