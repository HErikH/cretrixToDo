import { useAppSelector } from "../../store/hooks";
import { Link } from "react-router";
import { selectToDos } from "../../redux/toDo/selectors";
import { ToDoForm } from "../../components/toDoForm/ToDoForm";
import { todosByDate } from "../../helpers/functions/todosByDate";
import "./style.scss";

function ToDoList() {
  const todos = useAppSelector(selectToDos);

  const filteredByDate = todosByDate(todos);

  const sortedDates = Object.keys(filteredByDate).sort();

  return (
    <div className="todo-list-wrapper">
      <h1 className="todo-list-wrapper__title">To do list</h1>
      <ToDoForm />
    
      <div className="todo-list">
        <h2>Dates</h2>
        {sortedDates.length === 0 ? (
          <p>No todos yet. Add some above!</p>
        ) : (
          sortedDates.map((date) => (
            <div key={date} style={{ marginBottom: "15px" }}>
              <Link
                to={`/date/${date}`}
                className="todo-list__link"
              >
                <strong>{date} - ({filteredByDate[date].length})</strong>
                <span className="todo-list__arrow">&#8594;</span>
              </Link>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default ToDoList;
