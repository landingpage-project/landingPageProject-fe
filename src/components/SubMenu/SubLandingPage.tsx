import { Menu, type MenuProps } from "antd";
import { type subMenuItemsType } from "../../assets/data";

type SubLandingPageType = {
  onClick: MenuProps["onClick"];
  subMenuItems: subMenuItemsType[];
};

const SubLandingPage = ({ onClick, subMenuItems }: SubLandingPageType) => {
  return (
    <>
      <div className="px-4 py-2 text-xs font-semibold text-text-secondary border-t border-border-default mt-2 pt-4">
        QUẢN LÝ LANDING PAGES
      </div>

      <Menu
        mode="inline"
        selectedKeys={[location.pathname]}
        onClick={onClick}
        className="border-none bg-transparent text-[13px]"
        items={subMenuItems}
      />
    </>
  );
};

export default SubLandingPage;
