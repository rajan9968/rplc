import React from "react";
import { HomeOutlined } from "@ant-design/icons";
import { Breadcrumb, Tabs } from "antd";
import styles from "./style.module.css";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { RootState } from "../../redux/store";

const DitrictDetail = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const pathName = location.pathname.split("/");
  const district: any = useSelector((state: RootState) => state.district);
  const handleTabChange = (key: string) => {
    navigate(`${key}`);
  };
  return (
    <div className={styles.mainWrapper}>
      <div className={styles.breadcrumb}>
        <Breadcrumb>
          <Breadcrumb.Item href="/">
            <HomeOutlined />
          </Breadcrumb.Item>
          <Breadcrumb.Item>
            {district.name === "Chindwara" ? "Chhindwara Compact" : "Western MP Compact"}
          </Breadcrumb.Item>
        </Breadcrumb>
      </div>
      {district.name ? (
        <Tabs
          defaultActiveKey="overview"
          activeKey={pathName[pathName.length - 1]}
          onChange={handleTabChange}
          items={[
            {
              label: `Overview`,
              key: "overview",
              children: <Outlet />,
            },
            {
              label: `Projects`,
              key: "projects",
              children: <Outlet />,
            },
            {
              label: `Outputs`,
              key: "outputs",
              children: <Outlet />,
            },
            {
              label: `Outcomes`,
              key: "outcomes",
              children: <Outlet />,
            },
            {
              label: `Reports`,
              key: "reports",
              children: <Outlet />,
            },
          ]}
        />
      ) : (
        <p>Error</p>
      )}
    </div>
  );
};

export default DitrictDetail;
