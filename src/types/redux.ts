import { ClusterApiResponseType } from "./api";

export interface DistrictState {
  name: string;
  clusterData: ClusterApiResponseType | null;
}

export interface FetchClustersProps {
  name?: string;
  limit?: number;
  skip?: number;
}
