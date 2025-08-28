import { useState } from "react";
import { useAppDispatch } from "../../store/hooks";
import { addTodo } from "../../redux/toDo/actionCreators";
import "./style.scss";

export function ToDoForm() {
  const [text, setText] = useState("");
  const [date, setDate] = useState("");
  const dispatch = useAppDispatch();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (text.trim() && date) {
      dispatch(addTodo(text.trim(), date));
      setText("");
      setDate("");
    }
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <div className="todo-form__text-input-wrapper">
        <span className="todo-form__title">New Task</span>
        <input
          name="text"
          type="text"
          className="todo-form__text-input"
          required
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type here"
        />
      </div>
      <input
        name="date"
        type="date"
        className="todo-form__date-input"
        required
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />
      <button className="todo-form__add-button" type="submit">
        Add
      </button>
    </form>
  );
}
