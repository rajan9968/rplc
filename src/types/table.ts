export interface OutputsTableDataTypes {
  key: React.ReactNode;
  serialNo: number | string;
  indicator: string;
  yearKpi: string;
  progress: string;
  qrtr1: string;
  qrtr2: string;
  qrtr3: string;
  qrtr4: string;
  children?: OutputsTableDataTypes[];
}

export interface OutcomesTableDataTypes {
  key: React.ReactNode;
  serialNo: number | string;
  indicator: string;
  unit: string;
  yearKpi: string;
  result: string;
  2022: string;
  2023: string;
  2024: string;
  2025: string;
  children?: OutcomesTableDataTypes[];
}

export interface CommonTableProps {
  columns: any;
  data: any;
}
