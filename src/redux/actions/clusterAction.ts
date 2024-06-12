import { AnyAction, ThunkAction } from "@reduxjs/toolkit";
import axios from "axios";
import { FetchClustersProps } from "../../types/redux";
import { GET_CLUSTER_LIST } from "../../utils/endpoints";
import { setParamsToUrl } from "../../utils/helpers";
import { getClusterData } from "../reducers/districtSlice";
import { RootState } from "../store";

export const fetchClusters =
  (
    props?: FetchClustersProps
  ): ThunkAction<void, RootState, unknown, AnyAction> =>
  async (dispatch) => {
    const url = setParamsToUrl(GET_CLUSTER_LIST, [
      { key: "name", value: props?.name },
      { key: "limit", value: props?.limit },
      { key: "skip", value: props?.skip },
    ]);

    try {
      const { data } = await axios.get(url);
      dispatch(getClusterData(data?.data || null));
    } catch (err) {
      console.log("err: ", err);
    }
  };
