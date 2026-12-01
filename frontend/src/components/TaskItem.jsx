
function TaskItem({ task, onDelete, onEdit, onToggle }) {
    return (
        <div className={`task-item ${task.completed ? "completed" : ""}`}>

            <div className="task-info">
                <h3>{task.title}</h3>
                <p>{task.description}</p>

                <span className="task-status">
                    {task.completed ? "Completed" : "Pending"}
                </span>
            </div>

            <div className="task-actions">

                <button onClick={() => onToggle(task)}>
                    {task.completed ? "Mark Pending" : "Complete"}
                </button>

                <button onClick={() => onEdit(task)}>
                    Edit
                </button>

                <button onClick={() => onDelete(task.id)}>
                    Delete
                </button>

            </div>

        </div>
    );
}

export default TaskItem;
