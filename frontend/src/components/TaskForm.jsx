
import { useState, useEffect } from "react";

function TaskForm({
    onTaskAdded,
    editingTask,
    onTaskUpdated,
    onCancelEdit
}) {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");

    // Load selected task details into the form
    useEffect(() => {
        if (editingTask) {
            setTitle(editingTask.title);
            setDescription(editingTask.description);
        } else {
            setTitle("");
            setDescription("");
        }
    }, [editingTask]);

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!title.trim()) {
            alert("Please enter a task title");
            return;
        }

        const taskData = {
            title,
            description
        };

        if (editingTask) {
            onTaskUpdated(editingTask.id, taskData);
        } else {
            onTaskAdded(taskData);
        }

        setTitle("");
        setDescription("");
    };

    return (
        <form onSubmit={handleSubmit}>
            <h2>{editingTask ? "Edit Task" : "Add a New Task"}</h2>

            <input
                type="text"
                placeholder="Task title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />

            <textarea
                placeholder="Task description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
            />

            <button type="submit">
                {editingTask ? "Update Task" : "Add Task"}
            </button>

            {editingTask && (
                <button type="button" onClick={onCancelEdit}>
                    Cancel
                </button>
            )}
        </form>
    );
}

export default TaskForm;
