import React from "react";
import { Table } from "antd";
import type { ColumnsType } from "antd/es/table";
import type { TableRowSelection } from "antd/es/table/interface";

interface DataType {
  key: React.ReactNode;
  name: string;
  age: number;
  address: string;
  children?: DataType[];
}

interface TableDataTypes {
  key: React.ReactNode;
  serialNo: number | string;
  id: string;
  indicator: string;
  unit: string;
  yearKpi: string;
  yearExecute: string;
  qrtr1Kpi: string;
  qrtr1Execute: string;
  qrtr2Kpi: string;
  qrtr2Execute: string;
  qrtr3Kpi: string;
  qrtr3Execute: string;
  qrtr4Kpi: string;
  qrtr4Execute: string;
  children?: TableDataTypes[];
}

const columns1: ColumnsType<TableDataTypes> = [
  {
    title: "S.No",
    dataIndex: "serialNo",
    key: "serialno",
  },
  {
    title: "ID",
    dataIndex: "id",
    key: "id",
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
        title: "KPI",
        dataIndex: "yearKpi",
        key: "yearKpi",
      },
      {
        title: "Execute",
        dataIndex: "yearExecute",
        key: "yearExecute",
      },
    ],
  },
  {
    title: "Quarter 1",
    children: [
      {
        title: "KPI",
        dataIndex: "qrtr1Kpi",
        key: "qrtr1Kpi",
      },
      {
        title: "Execute",
        dataIndex: "qrtr1Execute",
        key: "qrtr1Execute",
      },
    ],
  },
  {
    title: "Quarter 2",
    children: [
      {
        title: "KPI",
        dataIndex: "qrtr2Kpi",
        key: "qrtr2Kpi",
      },
      {
        title: "Execute",
        dataIndex: "qrtr2Execute",
        key: "qrtr2Execute",
      },
    ],
  },
  {
    title: "Quarter 3",
    children: [
      {
        title: "KPI",
        dataIndex: "qrtr3Kpi",
        key: "qrtr3Kpi",
      },
      {
        title: "Execute",
        dataIndex: "qrtr3Execute",
        key: "qrtr3Execute",
      },
    ],
  },
  {
    title: "Quarter 4",
    children: [
      {
        title: "KPI",
        dataIndex: "qrtr4Kpi",
        key: "qrtr4Kpi",
      },
      {
        title: "Execute",
        dataIndex: "qrtr4Execute",
        key: "qrtr4Execute",
      },
    ],
  },
];

const columns: ColumnsType<DataType> = [
  {
    title: "Name",
    dataIndex: "name",
    key: "name",
  },
  {
    title: "Age",
    dataIndex: "age",
    key: "age",
    width: "12%",
  },
  {
    title: "Address",
    dataIndex: "address",
    width: "30%",
    key: "address",
  },
];

const data: DataType[] = [
  {
    key: 1,
    name: "John Brown sr.",
    age: 60,
    address: "New York No. 1 Lake Park",
    children: [
      {
        key: 11,
        name: "John Brown",
        age: 42,
        address: "New York No. 2 Lake Park",
      },
      {
        key: 12,
        name: "John Brown jr.",
        age: 30,
        address: "New York No. 3 Lake Park",
        children: [
          {
            key: 121,
            name: "Jimmy Brown",
            age: 16,
            address: "New York No. 3 Lake Park",
          },
        ],
      },
      {
        key: 13,
        name: "Jim Green sr.",
        age: 72,
        address: "London No. 1 Lake Park",
        children: [
          {
            key: 131,
            name: "Jim Green",
            age: 42,
            address: "London No. 2 Lake Park",
            children: [
              {
                key: 1311,
                name: "Jim Green jr.",
                age: 25,
                address: "London No. 3 Lake Park",
              },
              {
                key: 1312,
                name: "Jimmy Green sr.",
                age: 18,
                address: "London No. 4 Lake Park",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    key: 2,
    name: "Joe Black",
    age: 32,
    address: "Sidney No. 1 Lake Park",
  },
];

const data1: TableDataTypes[] = [
  {
    key: 1,
    serialNo: 1,
    id: "R.OP.FL.1",
    indicator: "# farmers are trained",
    unit: "Person",
    yearKpi: "2,456",
    yearExecute: "2,000",
    qrtr1Kpi: "-",
    qrtr1Execute: "-",
    qrtr2Kpi: "-",
    qrtr2Execute: "-",
    qrtr3Kpi: "1,000",
    qrtr3Execute: "200",
    qrtr4Kpi: "1,456",
    qrtr4Execute: "-",
    children: [
      {
        key: 11,
        serialNo: "",
        id: "-",
        indicator: "ACOM",
        unit: "",
        yearKpi: "456",
        yearExecute: "20",
        qrtr1Kpi: "-",
        qrtr1Execute: "-",
        qrtr2Kpi: "-",
        qrtr2Execute: "-",
        qrtr3Kpi: "1,000",
        qrtr3Execute: "200",
        qrtr4Kpi: "1,456",
        qrtr4Execute: "-",
      },
    ],
  },
];

// rowSelection objects indicates the need for row selection
const rowSelection: TableRowSelection<TableDataTypes> = {
  onChange: (selectedRowKeys, selectedRows) => {
    console.log(
      `selectedRowKeys: ${selectedRowKeys}`,
      "selectedRows: ",
      selectedRows
    );
  },
  onSelect: (record, selected, selectedRows) => {
    console.log(record, selected, selectedRows);
  },
  onSelectAll: (selected, selectedRows, changeRows) => {
    console.log(selected, selectedRows, changeRows);
  },
};

const CommonTable: React.FC = () => {
  return (
    <Table columns={columns1} rowSelection={rowSelection} dataSource={data1} />
  );
};

export default CommonTable;
