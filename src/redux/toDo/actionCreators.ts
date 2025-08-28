import { ADD_TODO, DELETE_TODO, EDIT_TODO, TOGGLE_TODO } from "./actionTypes";
import type { T_AddTodo, T_ToggleTodo, T_DeleteTodo, T_EditTodo } from "./types";

export const addTodo = (text: string, date: string): T_AddTodo => ({
  type: ADD_TODO,
  payload: {
    id: Date.now().toString(),
    text,
    completed: false,
    date,
    createdAt: Date.now(),
  },
});

export const toggleTodo = (
  id: T_ToggleTodo["payload"]["id"]
): T_ToggleTodo => ({
  type: TOGGLE_TODO,
  payload: { id },
});

export const deleteTodo = (
  id: T_DeleteTodo["payload"]["id"]
): T_DeleteTodo => ({
  type: DELETE_TODO,
  payload: { id },
});

export const editTodo = (
  id: T_EditTodo["payload"]["id"],
  text: T_EditTodo["payload"]["text"]
): T_EditTodo => ({
  type: EDIT_TODO,
  payload: { id, text },
});
