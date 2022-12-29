import { Layout, Breadcrumb } from "antd";
import { Outlet } from "react-router-dom";
import Header from "./Header";
import styles from "./styles/mainLayout.module.css";

const MainLayout = () => {
  return (
    <Layout style={{ maxHeight: "100vh" }}>
      <Header />
      <Layout className={styles.siteLayout}>
        <Layout.Content>
          <Outlet />
        </Layout.Content>
      </Layout>
    </Layout>
  );
};

export default MainLayout;
