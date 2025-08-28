import type { T_Todo } from "../../redux/toDo/types";

export function todosByDate(todos: T_Todo[]) {
  return todos.reduce((acc, todo) => {
    if (!acc[todo.date]) {
      acc[todo.date] = [];
    }

    acc[todo.date].push(todo);

    return acc;
  }, {} as Record<string, T_Todo[]>);
}
