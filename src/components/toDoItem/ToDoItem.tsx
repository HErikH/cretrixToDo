import { useState } from "react";
import { useAppDispatch } from "../../store/hooks";
import type { T_Todo } from "../../redux/toDo/types";
import {
  deleteTodo,
  editTodo,
  toggleTodo,
} from "../../redux/toDo/actionCreators";
import "./style.scss";

type T_Props = {
  todo: T_Todo;
};

function ToDoItem({ todo }: T_Props) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const dispatch = useAppDispatch();

  const handleEdit = () => {
    if (editText.trim()) {
      dispatch(editTodo(todo.id, editText.trim()));
      setIsEditing(false);
    }
  };

  const handleToggle = () => {
    dispatch(toggleTodo(todo.id));
  };

  const handleDelete = () => {
    dispatch(deleteTodo(todo.id));
  };

  return (
    <div className="todo-item">
      <div style={{ display: "flex", alignItems: "center", flex: 1 }}>
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={handleToggle}
          style={{ marginRight: "10px" }}
        />
        {isEditing ? (
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleEdit()}
            style={{ flex: 1, padding: "4px" }}
            autoFocus
          />
        ) : (
          <span
            style={{
              textDecoration: todo.completed ? "line-through" : "none",
              opacity: todo.completed ? 0.6 : 1,
              flex: 1,
              cursor: "pointer",
            }}
            onClick={() => setIsEditing(true)}
          >
            {todo.text}
          </span>
        )}
      </div>
      <div>
        <button
          onClick={() => {
            if (isEditing) {
              handleEdit();
            } else {
              setIsEditing(true);
            }
          }}
          className="todo-item__edit"
        >
          {isEditing ? "Save" : "Edit"}
        </button>
        <button onClick={handleDelete} className="todo-item__delete">
          Delete
        </button>
      </div>
    </div>
  );
}

export default ToDoItem;
