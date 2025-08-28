import { combineReducers } from "redux";
import { todoReducer } from "./toDo/reducer";

export const rootReducer = combineReducers({
    toDo: todoReducer,
})