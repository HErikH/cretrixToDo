import type { T_RootState } from "../../store/store";

export const selectToDos = (state: T_RootState) => state.toDo.todos