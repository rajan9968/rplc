import React from "react";
import { Button, DatePicker, DatePickerProps } from "antd";
import styles from "./style.module.css";
import CommonTable from "../../../components/tables/CommonTable";
import TabContent from "../../../components/TabContent/TabContent";
import { OutputsTableDataTypes } from "../../../types/table";
import { ColumnsType } from "antd/es/table";

const columns1: ColumnsType<OutputsTableDataTypes> = [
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
    title: "Year",
    children: [
      {
        title: "KPI - 2026",
        dataIndex: "yearKpi",
        key: "yearKpi",
      },
      {
        title: "Progress",
        dataIndex: "progress",
        key: "progress",
      },
    ],
  },
  {
    title: "2023",
    children: [
      {
        title: "Quarter 1",
        dataIndex: "qrtr1",
        key: "qrtr1",
      },
      {
        title: "Quarter 2",
        dataIndex: "qrtr2",
        key: "qrtr2",
      },
      {
        title: "Quarter 3",
        dataIndex: "qrtr3",
        key: "qrtr3",
      },
      {
        title: "Quarter 4",
        dataIndex: "qrtr4",
        key: "qrtr4",
      },
    ],
  },
];

const data1: OutputsTableDataTypes[] = [
  {
    key: 1,
    serialNo: 1,
    indicator: "Area in Hectars",
    yearKpi: "",
    progress: "",
    qrtr1: "",
    qrtr2: "",
    qrtr3: "",
    qrtr4: "",
    children: [
      {
        key: 11,
        serialNo: "",
        indicator: "Cover/ multi-cropping",
        yearKpi: "",
        progress: "",
        qrtr1: "",
        qrtr2: "",
        qrtr3: "",
        qrtr4: "",
        children: [
          {
            key: 111,
            serialNo: "",
            indicator: "Srijan",
            yearKpi: "",
            progress: "",
            qrtr1: "",
            qrtr2: "",
            qrtr3: "",
            qrtr4: "",
          },
          {
            key: 112,
            serialNo: "",
            indicator: "Green Foundation",
            yearKpi: "",
            progress: "",
            qrtr1: "",
            qrtr2: "",
            qrtr3: "",
            qrtr4: "",
          },
          {
            key: 113,
            serialNo: "",
            indicator: "Haqdarshak",
            yearKpi: "",
            progress: "",
            qrtr1: "",
            qrtr2: "",
            qrtr3: "",
            qrtr4: "",
          },
        ],
      },
      {
        key: 12,
        serialNo: "",
        indicator: "Agroforestry/ Microforests",
        yearKpi: "",
        progress: "",
        qrtr1: "",
        qrtr2: "",
        qrtr3: "",
        qrtr4: "",
      },
      {
        key: 13,
        serialNo: "",
        indicator: "Use of Bio - inputs / integrating livestock",
        yearKpi: "",
        progress: "",
        qrtr1: "",
        qrtr2: "",
        qrtr3: "",
        qrtr4: "",
        children: [
          {
            key: 111,
            serialNo: "",
            indicator: "Srijan",
            yearKpi: "",
            progress: "",
            qrtr1: "",
            qrtr2: "",
            qrtr3: "",
            qrtr4: "",
          },
          {
            key: 112,
            serialNo: "",
            indicator: "Green Foundation",
            yearKpi: "",
            progress: "",
            qrtr1: "",
            qrtr2: "",
            qrtr3: "",
            qrtr4: "",
          },
          {
            key: 113,
            serialNo: "",
            indicator: "Haqdarshak",
            yearKpi: "",
            progress: "",
            qrtr1: "",
            qrtr2: "",
            qrtr3: "",
            qrtr4: "",
          },
        ],
      },
      {
        key: 14,
        serialNo: "",
        indicator: "Land protected/ restored/ treated",
        yearKpi: "",
        progress: "",
        qrtr1: "",
        qrtr2: "",
        qrtr3: "",
        qrtr4: "",
      },
      {
        key: 15,
        serialNo: "",
        indicator: "Micro-irrigation",
        yearKpi: "",
        progress: "",
        qrtr1: "",
        qrtr2: "",
        qrtr3: "",
        qrtr4: "",
      },
    ],
  },
];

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
      <CommonTable columns={columns1} data={data1} />
    </TabContent>
  );
};

export default Outputs;
