import { useEffect, useReducer, useRef } from "react";
import { ActionType, StateType } from "../../types/hooks";

const initialState: StateType = {
  status: "idle",
  error: null,
  data: [],
};

const fetchReducer: (state: StateType, action: ActionType) => StateType = (
  state,
  action
) => {
  switch (action.type) {
    case "FETCHING":
      return { ...initialState, status: "fetching" };
    case "FETCHED":
      return { ...initialState, status: "fetched", data: action.payload };
    case "FETCH_ERROR":
      return { ...initialState, status: "error", error: action.payload };
    default:
      return state;
  }
};

const useFetchGet = (url: string) => {
  const cache = useRef<any>({});
  const [state, dispatch] = useReducer(fetchReducer, initialState);

  useEffect(() => {
    let cancelRequest = false;
    if (!url || !url?.trim()) return;

    const fetchData = async () => {
      dispatch({ type: "FETCHING" });
      if (cache.current[url]) {
        const data = cache.current[url];
        dispatch({ type: "FETCHED", payload: data });
      } else {
        try {
          const response = await fetch(url);
          const data = await response.json();
          cache.current[url] = data;
          if (cancelRequest) return;
          dispatch({ type: "FETCHED", payload: data });
        } catch (error) {
          if (cancelRequest) return;
          dispatch({ type: "FETCH_ERROR", payload: error.message });
        }
      }
    };

    fetchData();

    return function cleanup() {
      cancelRequest = true;
    };
  }, [url]);

  return state;
};

export { useFetchGet };
