import React from "react";
import ReportsPageContent from "../DistrictDetail/Reports/ReportsPageContent";
import styles from "./style.module.css";

const CommonReports = () => {
  return (
    <div className={styles.wrapper}>
      <h3>Common Reports</h3>
      <ReportsPageContent />
    </div>
  );
};

export default CommonReports;
