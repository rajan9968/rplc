import { useState } from "react";
import { Layout, Menu } from "antd";
import { Link } from "react-router-dom";
import type { MenuProps } from "antd";

type MenuItem = Required<MenuProps>["items"][number];

function getItem(
  label: React.ReactNode,
  key: React.Key,
  icon?: React.ReactNode,
  children?: MenuItem[]
): MenuItem {
  return {
    key,
    icon,
    children,
    label,
  } as MenuItem;
}

const items: MenuItem[] = [
  getItem("About RPLC", "1"),
  getItem("Common Reports", "2"),
  // getItem("Team", "sub2", <></>, [
  //   getItem("Team 1", "6"),
  //   getItem("Team 2", "8"),
  // ]),
];

const Header = () => {
  const [collapsed, setCollapsed] = useState<boolean>(true);

  return (
    <Layout.Header
      style={{ position: "sticky", top: 0, zIndex: 1, width: "100%", backgroundColor: '#00635B' }}
    >
      <div
        style={{
          float: "left",
        }}
      >
        <h4 style={{ color: "#FFFFFF" }}>RPLC Dashboard</h4>
      </div>
      <Menu
        theme="dark"
        mode="horizontal"
        style={{ float: "right", backgroundColor: 'transparent' }}
        items={items}
      />
    </Layout.Header>
  );
};

export default Header;
