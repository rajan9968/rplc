export interface ReportsPageContentProps {
  source: "Resources" | "Reports";
}

export interface ResponseDataType {
  loading: boolean;
  data: any;
  total?: number;
}
