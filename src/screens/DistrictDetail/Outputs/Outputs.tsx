import React from "react";
import { Button, DatePicker, DatePickerProps } from "antd";
import styles from "./style.module.css";
import CommonTable from "../../../components/tables/CommonTable";

const Outputs = () => {
  const onChange: DatePickerProps["onChange"] = (date, dateString) => {
    console.log(date, dateString);
  };

  return (
    <div>
      <div className={styles.headerWrapper}>
        <DatePicker onChange={onChange} picker="year" />
        <Button shape="round" className={styles.downloadBtn}>
          Downlaod
        </Button>
      </div>
      <CommonTable />
    </div>
  );
};

export default Outputs;
