import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../services/api";

function EditTask() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    status: "Pending",
    priority: "Medium",
    dueDate: "",
  });

  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTask = async () => {
      const res = await API.get(`/tasks/${id}`);

      setFormData({
        title: res.data.title || "",
        description: res.data.description || "",
        status: res.data.status || "Pending",
        priority: res.data.priority || "Medium",
        dueDate: res.data.dueDate ? res.data.dueDate.split("T")[0] : "",
      });
    };

    fetchTask();
  }, [id]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const updateTask = async (e) => {
    e.preventDefault();

    await API.put(`/tasks/${id}`, formData);

    alert("Task updated successfully");
    navigate("/dashboard");
  };

  return (
    <div className="edit-page">
      <div className="edit-card">
        <h1>Edit Task</h1>
        <p>Update your task details below.</p>

        <form onSubmit={updateTask}>
          <input
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Task title"
            required
          />

          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Task description"
          />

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

          <button type="submit">Update Task</button>

          <button
            type="button"
            className="back-btn"
            onClick={() => navigate("/dashboard")}
          >
            Back
          </button>
        </form>
      </div>
    </div>
  );
}

export default EditTask;