export interface ActionType {
  type: string;
  payload?: any;
}

export interface StateType {
  status: "idle" | "fetching" | "fetched" | "error";
  error?: any;
  data: any;
}
