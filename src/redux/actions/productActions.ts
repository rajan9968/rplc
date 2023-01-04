import axios from "axios";
// import {
//   setProductCount,
//   setProducts,
//   setStatus,
//   STATUSES,
// } from "../reducers/productReducer";
// import { AppDispatch, BASE_URL, RootState } from "../store";
// import { message } from "antd";
// import { IFetchProductsProps } from "../../types/redux";

// export const fetchProducts =
//   (props?: IFetchProductsProps) =>
//   async (dispatch: AppDispatch, getState: RootState) => {
//     dispatch(setStatus(STATUSES.LOADING));

//     let url: string | URL = new URL(`${BASE_URL}/products`);
//     props?.limit && url.searchParams.set("limit", props?.limit?.toString());
//     props?.page && url.searchParams.set("page", props?.page?.toString());
//     props?.category && url.searchParams.set("category", props?.category);
//     props?.keyword && url.searchParams.set("keyword", props?.keyword);
//     props?.price_gt &&
//       url.searchParams.set("price[gt]", props?.price_gt?.toString());
//     props?.price_lt &&
//       url.searchParams.set("price[lt]", props?.price_lt?.toString());

//     url = url.toString();
//     try {
//       const { data } = await axios.get(url);
//       dispatch(setProducts(data.data));
//       dispatch(setProductCount(data.count));
//       dispatch(setStatus(STATUSES.IDLE));
//     } catch (err: any) {
//       console.log("error: ", err.message);
//       message.error(err.message);
//       dispatch(setStatus(STATUSES.ERROR));
//     }
//   };
