import React from "react";
import styles from "./style.module.css";
import Footer from "../Footer";

const TabContent = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className={styles.wrapper}>
      {children}
      <Footer />
    </div>
  );
};

export default TabContent;
