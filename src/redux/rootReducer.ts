import counterReducer from "./reducers/counterSlice";
import districtReducer from "./reducers/districtSlice";

const rootReducer: any = {
  counter: counterReducer,
  district: districtReducer,
};

export default rootReducer;
