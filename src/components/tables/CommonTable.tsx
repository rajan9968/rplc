import React from "react";
import { Table } from "antd";
import type { TableRowSelection } from "antd/es/table/interface";
import { CommonTableProps, OutputsTableDataTypes } from "../../types/table";

// rowSelection objects indicates the need for row selection
const rowSelection: TableRowSelection<OutputsTableDataTypes> = {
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

const CommonTable: React.FC<CommonTableProps> = ({ columns, data }) => {
  return (
    <Table columns={columns} rowSelection={rowSelection} dataSource={data} size="small" />
  );
};

export default CommonTable;
