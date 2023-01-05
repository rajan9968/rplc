import React from "react";
import ReportsPageContent from "../DistrictDetail/Reports/ReportsPageContent";
import styles from "./style.module.css";

const CommonReports = () => {
  return (
    <div className={styles.wrapper}>
      <h3>Resources</h3>
      <ReportsPageContent source="Resources" />
    </div>
  );
};

export default CommonReports;
