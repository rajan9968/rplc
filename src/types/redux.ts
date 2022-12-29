
export interface IStatuses {
  IDLE: "idle";
  ERROR: "error";
  LOADING: "loading";
}

export type Status = "idle" | "error" | "loading";

export interface ProductState {
  count: number;
  status: Status;
}

export interface IFetchProductsProps {
  limit?: number;
  page?: number;
  price_gt?: number;
  price_lt?: number;
  category?: string;
  keyword?: string;
}
