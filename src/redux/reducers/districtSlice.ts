import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

export interface DistrictState {
  name: string;
}

const initialState: DistrictState = {
  name: "",
};

const districtSlice = createSlice({
  name: "district",
  initialState,
  reducers: {
    setName: (state, action: PayloadAction<string>) => {
      state.name = action.payload;
    },
  },
});

export const { setName } = districtSlice.actions;
export default districtSlice.reducer;
