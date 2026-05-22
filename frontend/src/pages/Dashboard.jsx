import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    status: "Pending",
    priority: "Medium",
    dueDate: "",
  });

  const navigate = useNavigate();

  const fetchTasks = async () => {
    const res = await API.get("/tasks");
    setTasks(res.data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const addTask = async (e) => {
    e.preventDefault();
    await API.post("/tasks", formData);
    setFormData({
      title: "",
      description: "",
      status: "Pending",
      priority: "Medium",
      dueDate: "",
    });
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await API.delete(`/tasks/${id}`);
    fetchTasks();
  };

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="dashboard-page">
      <nav className="navbar">
        <h2>TaskFlow</h2>
        <button onClick={logout}>Logout</button>
      </nav>

      <main className="dashboard-container">
        <section className="hero">
          <h1>Task Management Dashboard</h1>
          <p>Create, track, and organize your work efficiently.</p>
        </section>

        <section className="task-form-card">
          <h2>Add New Task</h2>

          <form onSubmit={addTask}>
            <input
              name="title"
              placeholder="Task title"
              value={formData.title}
              onChange={handleChange}
              required
            />

            <textarea
              name="description"
              placeholder="Task description"
              value={formData.description}
              onChange={handleChange}
            />

            <div className="form-row">
              <select name="status" value={formData.status} onChange={handleChange}>
                <option>Pending</option>
                <option>In Progress</option>
                <option>Completed</option>
              </select>

              <select name="priority" value={formData.priority} onChange={handleChange}>
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>

              <input
                type="date"
                name="dueDate"
                value={formData.dueDate}
                onChange={handleChange}
              />
            </div>

            <button type="submit">Add Task</button>
          </form>
        </section>

        <section className="tasks-grid">
          {tasks.length === 0 ? (
            <p className="empty-text">No tasks added yet.</p>
          ) : (
            tasks.map((task) => (
              <div className="professional-task-card" key={task._id}>
                <div className="task-header">
                  <h3>{task.title}</h3>
                  <span className={`priority ${task.priority.toLowerCase()}`}>
                    {task.priority}
                  </span>
                </div>

                <p>{task.description}</p>

                <div className="task-meta">
                  <span>Status: {task.status}</span>
                  <span>
                    Due:{" "}
                    {task.dueDate
                      ? new Date(task.dueDate).toLocaleDateString()
                      : "No date"}
                  </span>
                </div>

                <div className="card-actions">
  <button
    className="edit-btn"
    onClick={() => navigate(`/edit/${task._id}`)}
  >
    Edit Task
  </button>

  <button
    className="delete-btn"
    onClick={() => deleteTask(task._id)}
  >
    Delete Task
  </button>
</div>
              </div>
            ))
          )}
        </section>
      </main>
    </div>
  );
}

export default Dashboard;