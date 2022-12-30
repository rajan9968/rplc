import React from "react";
import { Button, DatePicker, DatePickerProps } from "antd";
import styles from "./style.module.css";
import CommonTable from "../../../components/tables/CommonTable";
import TabContent from "../../../components/TabContent/TabContent";

const Outputs = () => {
  const onChange: DatePickerProps["onChange"] = (date, dateString) => {
    console.log(date, dateString);
  };

  return (
    <TabContent>
      <div className={styles.headerWrapper}>
        <DatePicker onChange={onChange} picker="year" />
        <Button shape="round" className={styles.downloadBtn}>
          Downlaod
        </Button>
      </div>
      <CommonTable />
    </TabContent>
  );
};

export default Outputs;
