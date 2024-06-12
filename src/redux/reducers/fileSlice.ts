import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

const initialState: { fileUrl: string } = {
  fileUrl: "",
};

const fileSlice = createSlice({
  name: "file",
  initialState,
  reducers: {
    setFileUrl: (state, action: PayloadAction<string>) => {
      state.fileUrl = action.payload;
    },
  },
});

export const { setFileUrl } = fileSlice.actions;
export default fileSlice.reducer;
