import React from "react";
import { Layout } from "antd";
import { Outlet } from "react-router-dom";
import Header from "./Header";
import styles from "./styles/mainLayout.module.css";
import Footer from "./Footer";

const MainLayout = () => {
  return (
    <Layout style={{ maxHeight: "100vh", minHeight: "100vh" }}>
      <Header />
      <Layout className={styles.siteLayout}>
        <Layout.Content>
          <Outlet />
        </Layout.Content>
      </Layout>
      <Footer />
    </Layout>
  );
};

export default MainLayout;
