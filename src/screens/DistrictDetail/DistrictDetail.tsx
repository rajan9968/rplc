import React from "react";
import { HomeOutlined } from "@ant-design/icons";
import { Breadcrumb, Tabs } from "antd";
import styles from "./style.module.css";
import Overview from "./Overview";
import Outputs from "./Outputs";
import Reports from "./Reports";
import Projects from "./Projects";
import { useLocation } from "react-router-dom";

const DitrictDetail = () => {
  const location = useLocation();
  const handleTabChange = (key: string) => {
    console.log(key);
  };
  return (
    <div className={styles.mainWrapper}>
      <div className={styles.breadcrumb}>
        <Breadcrumb>
          <Breadcrumb.Item href="/">
            <HomeOutlined />
          </Breadcrumb.Item>
          <Breadcrumb.Item>Chindwara</Breadcrumb.Item>
        </Breadcrumb>
      </div>
      {location.state ? (
        <Tabs
          defaultActiveKey="1"
          onChange={handleTabChange}
          items={[
            {
              label: `Overview`,
              key: "1",
              children: <Overview />,
            },
            {
              label: `Outputs`,
              key: "2",
              children: <Outputs />,
            },
            {
              label: `Outcomes`,
              key: "3",
              children: <Outputs />,
            },
            {
              label: `Reports`,
              key: "4",
              children: <Reports />,
            },
            {
              label: `Projects`,
              key: "5",
              children: <Projects />,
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
