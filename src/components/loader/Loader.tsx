import React from "react";
import { Spin } from "antd";
import styles from "./style.module.css";

const Loader = () => {
  return (
    <div className={styles.loaderWrapper}>
      <Spin size="large" />
    </div>
  );
};

export default Loader;
