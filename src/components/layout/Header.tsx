import React from "react";
import { Layout, Menu } from "antd";
import { useNavigate } from "react-router-dom";
import type { MenuProps } from "antd";
import styles from "./styles/header.module.css";
import logo from "../../assets/wireframe/RPLCLogo.png";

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
  getItem("About RPLC", "/about-rplc"),
  getItem("Resources", "/common-reports"),
  // getItem("Team", "sub2", <></>, [
  //   getItem("Team 1", "6"),
  //   getItem("Team 2", "8"),
  // ]),
];

const Header = () => {
  const navigate = useNavigate();

  const goToHome = () => {
    navigate("/");
  };

  return (
    <Layout.Header className={styles.headerWrapper}>
      <div className={styles.headerTitle}>
        <img src={logo} alt="logo" onClick={goToHome} />
        <h4 style={{ color: "#FFFFFF" }}>RPLC Dashboard</h4>
      </div>
      <Menu
        theme="dark"
        mode="horizontal"
        style={{ float: "right", backgroundColor: "transparent" }}
        items={items}
        onClick={(info) => navigate(info.key)}
      />
    </Layout.Header>
  );
};

export default Header;
