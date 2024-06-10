export interface ReportsPageContentProps {
  source: "Resources" | "Reports";
}

export interface ResponseDataType {
  loading: boolean;
  data: any;
  total?: number;
}
export interface ReportFilterType {
  year: string | null;
  name: string;
}
