
import TaskItem from "./TaskItem";

function TaskList({ tasks, onDelete, onEdit, onToggle }) {
    return (
        <div className="task-list">
            <h2>My Tasks</h2>

            {tasks.length === 0 ? (
                <p>No tasks available. Add your first task!</p>
            ) : (
                tasks.map((task) => (
                    <TaskItem
                        key={task.id}
                        task={task}
                        onDelete={onDelete}
                        onEdit={onEdit}
                        onToggle={onToggle}
                    />
                ))
            )}
        </div>
    );
}

export default TaskList;
