import React from "react";
import styles from "./style.module.css";

const TabContent = ({ children }: { children: React.ReactNode }) => {
  return <div className={styles.wrapper}>{children}</div>;
};

export default TabContent;
