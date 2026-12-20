import { useRef, useState } from "react"
import './main.css'

export default function MainLayout() {
    const inputTaskRef = useRef();
    const [tasks, setTasks] = useState([]);

    function handleAddTask() {
        let content = inputTaskRef?.current?.value;
        const focusInput = inputTaskRef.current.focus();
        if (content == "") {
            alert("Hay nhap noi dung can lam!");
            focusInput;
            return;
        }; 
        setTasks(pre => [...pre, { id: Math.random(), content: content}]);
        inputTaskRef.current.value = "";
        focusInput;
    }

    function handleDeleteTask(taskId) {
        setTasks(pre =>
            pre.filter(({ id }) => id !== taskId)
        )
    }
    return (
        <>
            <div className="todo-page">
    <main className="todo">
      <h1 className="todo-title">Tasks</h1>
      <p className="todo-count">
        {tasks?.length ?? 0} {tasks?.length === 1 ? "task" : "tasks"}
      </p>

      <form
        className="todo-form"
        onSubmit={(e) => {
          e.preventDefault(); // Enter cũng thêm được task
          handleAddTask();
        }}
      >
        <input
          className="todo-input"
          type="text"
          ref={inputTaskRef}
          placeholder="What needs doing?"
          aria-label="New task"
        />
        <button className="todo-add" type="submit">
          Add task
        </button>
      </form>

      {tasks?.length ? (
        <ul className="todo-list">
          {tasks.map(({ content, id }) => (
            <li className="todo-item" key={id}>
              <span className="todo-text">{content}</span>
              <button
                className="todo-delete"
                type="button"
                title="Delete"
                aria-label={`Delete task: ${content}`}
                onClick={() =>
                  window.confirm("⚠️ Are you sure to delete?") && handleDeleteTask(id)
                }
              >
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" />
                </svg>
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="todo-empty">No tasks yet. Add your first one above.</p>
      )}
    </main>
  </div>
        </>
    )
}