import { createSlice, PayloadAction } from "@reduxjs/toolkit";
// import { IProduct } from "../../types/product";
// import { IStatuses, ProductState, Status } from "../../types/redux";
// import type { RootState } from "../store";

// export const STATUSES: IStatuses = Object.freeze({
//   IDLE: "idle",
//   ERROR: "error",
//   LOADING: "loading",
// });

// // Define the initial state using that type
// const initialState: ProductState = {
//   data: [],
//   count: 0,
//   status: STATUSES.IDLE,
// };

// export const productSlice = createSlice({
//   name: "product",
//   // `createSlice` will infer the state type from the `initialState` argument
//   initialState,
//   reducers: {
//     setProducts: (state: RootState, action: PayloadAction<IProduct[]>) => {
//       state.data = action.payload;
//     },
//     setStatus: (state: RootState, action: PayloadAction<Status>) => {
//       state.status = action.payload;
//     },
//     setProductCount: (state, action: PayloadAction<number>) => {
//       state.count = action.payload;
//     },
//   },
// });

// export const { setProducts, setStatus, setProductCount } = productSlice.actions;

// // Other code such as selectors can use the imported `RootState` type
// // export const selectCount = (state: RootState) => state.product.value;

// export default productSlice.reducer;
