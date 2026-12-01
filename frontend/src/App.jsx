
import { useState, useEffect } from "react";
import api from "./services/api";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

function App() {
    const [tasks, setTasks] = useState([]);
    const [editingTask, setEditingTask] = useState(null);

    const fetchTasks = async () => {
        try {
            const response = await api.get("/tasks/");
            setTasks(response.data);
        } catch (error) {
            console.error("Error fetching tasks:", error);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    const addTask = async (taskData) => {
        try {
            await api.post("/tasks/create/", taskData);
            await fetchTasks();
        } catch (error) {
            console.error("Error adding task:", error);
        }
    };

    const editTask = (task) => {
        setEditingTask(task);
    };

    const updateTask = async (id, taskData) => {
        try {
            await api.put(`/tasks/${id}/update/`, taskData);
            setEditingTask(null);
            await fetchTasks();
        } catch (error) {
            console.error("Error updating task:", error);
        }
    };

    const deleteTask = async (id) => {
        try {
            await api.delete(`/tasks/${id}/delete/`);
            await fetchTasks();
        } catch (error) {
            console.error("Error deleting task:", error);
        }
    };

    const completedTasks = tasks.filter(
        (task) => task.completed
    ).length;


    const toggleTask = async (task) => {
    try {
        await api.put(`/tasks/${task.id}/update/`, {
            title: task.title,
            description: task.description,
            completed: !task.completed
        });

        await fetchTasks();

    } catch (error) {
        console.error("Error updating task status:", error);
    }
};

    const pendingTasks = tasks.length - completedTasks;

    return (
        <div className="app">

            <header className="dashboard-header">
                <div>
                    <h1>Task Manager</h1>
                    <p>Organise your day and stay productive.</p>
                </div>
            </header>

            <section className="statistics">

                <div className="stat-card">
                    <h3>Total Tasks</h3>
                    <p>{tasks.length}</p>
                </div>

                <div className="stat-card">
                    <h3>Completed</h3>
                    <p>{completedTasks}</p>
                </div>

                <div className="stat-card">
                    <h3>Pending</h3>
                    <p>{pendingTasks}</p>
                </div>

            </section>

            <TaskForm
                onTaskAdded={addTask}
                editingTask={editingTask}
                onTaskUpdated={updateTask}
                onCancelEdit={() => setEditingTask(null)}
            />

            <TaskList
                tasks={tasks}
                onDelete={deleteTask}
                onEdit={editTask}
                onToggle={toggleTask}
            />

        </div>
    );
}

export default App;
