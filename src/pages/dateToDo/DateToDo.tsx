import { Link, useParams } from "react-router";
import { useAppSelector } from "../../store/hooks";
import { selectToDos } from "../../redux/toDo/selectors";
import ToDoItem from "../../components/toDoItem/ToDoItem";
import "./style.scss";

function DateToDo() {
  const { date } = useParams<{ date: string }>();
  const todos = useAppSelector(selectToDos);

  const dateTodos = todos.filter((todo) => todo.date === date);

  return (
    <div className="date-todos">
      <Link to="/" className="date-todos__go-back">
        <span className="date-todos__go-back-arrow">←</span>
        Go Back
      </Link>

      <h1>
        {date} ({ dateTodos.length })
      </h1>

      {dateTodos.length === 0 ? (
        <p>No todos for this date.</p>
      ) : (
        <div className="date-todos__list">
          {dateTodos.map((todo) => (
            <ToDoItem key={todo.id} todo={todo} />
          ))}
        </div>
      )}
    </div>
  );
}

export default DateToDo;
