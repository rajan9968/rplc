import counterReducer from "./reducers/counterSlice";
import districtReducer from "./reducers/districtSlice";
import fileSlice from "./reducers/fileSlice";

const rootReducer: any = {
  counter: counterReducer,
  district: districtReducer,
  file: fileSlice,
};

export default rootReducer;
