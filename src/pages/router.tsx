import { createBrowserRouter } from "react-router";
import { MainLayout } from "./MainLayout";
import { NotFoundPage } from "./notFound/NotFound";
import ToDoList from "./toDoList/ToDoList";
import DateToDo from "./dateToDo/DateToDo";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <ToDoList />,
      },
      {
        path: "date/:date",
        element: <DateToDo />,
      },
      {
        path: "*",
        element: <NotFoundPage />,
      },
    ],
  },
]);
