import type { ADD_TODO, TOGGLE_TODO, DELETE_TODO, EDIT_TODO } from "./actionTypes";

export type T_Todo = {
  id: string;
  text: string;
  completed: boolean;
  date: string;
  createdAt: number;
};

export type T_TodoState = {
  todos: T_Todo[];
};

export type T_AddTodo = {
  type: typeof ADD_TODO;
  payload: T_Todo;
};

export type T_ToggleTodo = {
  type: typeof TOGGLE_TODO;
  payload: { id: string };
};

export type T_DeleteTodo = {
  type: typeof DELETE_TODO;
  payload: { id: string };
};

export type T_EditTodo = {
  type: typeof EDIT_TODO;
  payload: { id: string; text: string };
};

// Union of all todo actions
export type T_TodoActions =
  | T_AddTodo
  | T_ToggleTodo
  | T_DeleteTodo
  | T_EditTodo;