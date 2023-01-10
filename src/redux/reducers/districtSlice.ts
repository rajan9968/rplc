import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import { DistrictState } from "../../types/redux";
import { ClusterApiResponseType } from "../../types/api";

const initialState: DistrictState = {
  name: "",
  clusterData: null,
};

const districtSlice = createSlice({
  name: "district",
  initialState,
  reducers: {
    setName: (state, action: PayloadAction<string>) => {
      state.name = action.payload;
    },
    getClusterData: (
      state,
      action: PayloadAction<ClusterApiResponseType | null>
    ) => {
      state.clusterData = action.payload;
    },
  },
});

export const { setName, getClusterData } = districtSlice.actions;
export default districtSlice.reducer;
