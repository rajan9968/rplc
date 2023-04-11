import React from "react";
import { Button, DatePicker, DatePickerProps } from "antd";
import styles from "./style.module.css";
import CommonTable from "../../../components/tables/CommonTable";
import TabContent from "../../../components/TabContent/TabContent";
import { OutcomesTableDataTypes } from "../../../types/table";
import { ColumnsType } from "antd/es/table";

const columns: ColumnsType<OutcomesTableDataTypes> = [
  {
    title: "S.No",
    dataIndex: "serialNo",
    key: "serialno",
  },
  {
    title: "Indicator",
    dataIndex: "indicator",
    key: "indicator",
  },
  {
    title: "Unit",
    dataIndex: "unit",
    key: "unit",
  },
  {
    title: "Year",
    children: [
      {
        title: "KPI - 2026",
        dataIndex: "yearKpi",
        key: "yearKpi",
        width: 100,
      },
    ],
  },
  {
    title: "2022-2026",
    width: 120,
    children: [
      {
        title: "Result",
        dataIndex: "result",
        key: "result",
      },
    ],
  },
  {
    title: "2022",
    dataIndex: "2022",
    key: "2022",
  },
  {
    title: "2023",
    dataIndex: "2023",
    key: "2023",
  },
  {
    title: "2024",
    dataIndex: "2024",
    key: "2024",
  },
  {
    title: "2025",
    dataIndex: "2025",
    key: "2025",
  },
  {
    title: "2026",
    dataIndex: "2026",
    key: "2026",
  },
];

const data: OutcomesTableDataTypes[] = [
  {
    key: 1,
    serialNo: 1,
    indicator: "Percent increase in area under regenerative practices",
    unit: "%",
    yearKpi: "",
    result: "",
    "2022": "",
    "2023": "",
    "2024": "",
    "2025": "",
  },
  {
    key: 2,
    serialNo: 2,
    indicator: "Farmers adoption rates for regenerative practices",
    unit: "%",
    yearKpi: "",
    result: "",
    "2022": "",
    "2023": "",
    "2024": "",
    "2025": "",
  },
  {
    key: 3,
    serialNo: 3,
    indicator: "Percentage increase in area protected/ restored/ governed",
    unit: "%",
    yearKpi: "",
    result: "",
    "2022": "",
    "2023": "",
    "2024": "",
    "2025": "",
  },
  {
    key: 4,
    serialNo: 4,
    indicator: "Percentage increase in farm incomes",
    unit: "%",
    yearKpi: "",
    result: "",
    "2022": "",
    "2023": "",
    "2024": "",
    "2025": "",
  },
  {
    key: 5,
    serialNo: 5,
    indicator: "Percent increase in the soil organic carbon (SOC)",
    unit: "%",
    yearKpi: "",
    result: "",
    "2022": "",
    "2023": "",
    "2024": "",
    "2025": "",
  },
  {
    key: 6,
    serialNo: 6,
    indicator: "Percent Greenhouse gas emissions reduced",
    unit: "%",
    yearKpi: "",
    result: "",
    "2022": "",
    "2023": "",
    "2024": "",
    "2025": "",
  },
  {
    key: 7,
    serialNo: 7,
    indicator:
      "Percent increase in the Water Use Efficiency (WUE) in the major crops",
    unit: "%",
    yearKpi: "",
    result: "",
    "2022": "",
    "2023": "",
    "2024": "",
    "2025": "",
  },
  {
    key: 8,
    serialNo: 8,
    indicator: "Percentage reduction in agro-chemicals usage",
    unit: "%",
    yearKpi: "",
    result: "",
    "2022": "",
    "2023": "",
    "2024": "",
    "2025": "",
  },
  {
    key: 9,
    serialNo: 9,
    indicator:
      "Percent of women-led bio-inputs commercial production and supply facilities in the landscape",
    unit: "%",
    yearKpi: "",
    result: "",
    "2022": "",
    "2023": "",
    "2024": "",
    "2025": "",
  },
];

const Outcomes = () => {
  const onChange: DatePickerProps["onChange"] = (date, dateString) => {
    console.log(date, dateString);
  };

  return (
    <TabContent>
      <div className={styles.headerWrapper}>
        <DatePicker onChange={onChange} picker="year" />
        <Button shape="round" className={styles.downloadBtn}>
          Download
        </Button>
      </div>
      <CommonTable columns={columns} data={data} />
    </TabContent>
  );
};

export default Outcomes;
