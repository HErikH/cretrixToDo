import { legacy_createStore, type Reducer } from "redux";
import { rootReducer } from "../redux/rootReducer";
import { composeWithDevTools } from "@redux-devtools/extension";
import type { T_TodoState } from "../redux/toDo/types";

export const store = legacy_createStore(
  rootReducer as Reducer,
  composeWithDevTools()
);

export type T_RootState = {
  toDo: T_TodoState;
};
export type T_Dispatch = typeof store.dispatch;
