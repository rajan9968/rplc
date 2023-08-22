export interface OutputsTableDataTypes {
  key: React.ReactNode;
  serialNo: number | string;
  indicator: string;
  yearKpi?: string;
  progress?: string;
  unit?: string;
  annual_progress?: string;
  total_progress?: string;
  total_target?: string;
  quarter_1: string;
  quarter_2: string;
  quarter_3: string;
  quarter_4: string;
  children?: OutputsTableDataTypes[];
}

export interface OutcomesTableDataTypes {
  key: number | string;
  serialNo: number | string;
  indicator: string;
  unit: string;
  total: string;
  children?: OutcomesTableDataTypes[];
}

export interface CommonTableProps {
  columns: any;
  data: any;
}
