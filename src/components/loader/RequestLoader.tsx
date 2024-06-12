import React from "react";
import { Spin } from "antd";
import styles from "./style.module.css";

const RequestLoader = () => {
  return (
    <div className={styles.requestLoader}>
      <Spin size="large" />
    </div>
  );
};

export default RequestLoader;
