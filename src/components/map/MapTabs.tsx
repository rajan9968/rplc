import React from "react";
import styles from "./styles.module.css";
import { Tabs, TabsProps } from "antd";

const items: TabsProps["items"] = [
  {
    key: "chindwara",
    label: "Chindwara",
    children: "Content of chindwarad",
  },
  {
    key: "western",
    label: "Western MP",
    children: "Content of Western MP",
  },
];

const MapTabs = () => {
  return (
    <div className={styles.mapTabsWrapper}>
      <Tabs items={items} />
    </div>
  );
};

export default MapTabs;
