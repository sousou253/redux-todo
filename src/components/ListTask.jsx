import { useSelector, useDispatch } from "react-redux";
import { setFilter } from "../redux/todoSlice";
import Task from "./Task";

const ListTask = () => {
  const { tasks, filter } = useSelector((state) => state.todos);
  const dispatch = useDispatch();

  const filteredTasks = tasks.filter((task) => {
    if (filter === "done") return task.isDone;
    if (filter === "notDone") return !task.isDone;
    return true;
  });

  return (
    <div className="list-task">
      <div className="filters">
        <button
          className={filter === "all" ? "active" : ""}
          onClick={() => dispatch(setFilter("all"))}
        >
          All
        </button>
        <button
          className={filter === "done" ? "active" : ""}
          onClick={() => dispatch(setFilter("done"))}
        >
          Done
        </button>
        <button
          className={filter === "notDone" ? "active" : ""}
          onClick={() => dispatch(setFilter("notDone"))}
        >
          Not Done
        </button>
      </div>

      {filteredTasks.length === 0 ? (
        <p className="empty">No tasks found.</p>
      ) : (
        filteredTasks.map((task) => <Task key={task.id} task={task} />)
      )}
    </div>
  );
};

export default ListTask;
