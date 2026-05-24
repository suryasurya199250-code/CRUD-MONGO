import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [tasks, setTasks] = useState([]);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    priority: "Medium",
  });

  const [editingId, setEditingId] = useState(null);

  const fetchTasks = async () => {
    try {
      const res = await axios.get("http://localhost:5000/tasks");
      setTasks(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const addOrUpdateTask = async (e) => {
    e.preventDefault();

    if (!formData.title || !formData.description) {
      alert("Fill all fields");
      return;
    }

    try {
      if (editingId) {
        await axios.put(
          `http://localhost:5000/tasks/${editingId}`,
          formData
        );
      } else {
        await axios.post("http://localhost:5000/tasks", formData);
      }

      setFormData({
        title: "",
        description: "",
        priority: "Medium",
      });

      setEditingId(null);

      fetchTasks();
    } catch (error) {
      console.log(error);
    }
  };

  const deleteTask = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/tasks/${id}`);
      fetchTasks();
    } catch (error) {
      console.log(error);
    }
  };

  const toggleComplete = async (task) => {
    try {
      await axios.put(`http://localhost:5000/tasks/${task._id}`, {
        completed: !task.completed,
      });

      fetchTasks();
    } catch (error) {
      console.log(error);
    }
  };

  const editTask = (task) => {
    setFormData({
      title: task.title,
      description: task.description,
      priority: task.priority,
    });

    setEditingId(task._id);
  };

  const cancelEdit = () => {
    setEditingId(null);

    setFormData({
      title: "",
      description: "",
      priority: "Medium",
    });
  };

  return (
    <div className="container">
      <div className="left-panel">
        <h1>Pulse Tasks</h1>

        <p>
          Organize your workflow with a clean modern task management experience.
        </p>

        <form onSubmit={addOrUpdateTask}>
          <input
            type="text"
            placeholder="Task title"
            name="title"
            value={formData.title}
            onChange={handleChange}
          />

          <textarea
            placeholder="Task description"
            name="description"
            value={formData.description}
            onChange={handleChange}
          ></textarea>

          <select
            name="priority"
            value={formData.priority}
            onChange={handleChange}
          >
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>

          <button type="submit">
            {editingId ? "Update Task" : "Add Task"}
          </button>

          {editingId && (
            <button
              type="button"
              onClick={cancelEdit}
            >
              Cancel Editing
            </button>
          )}
        </form>
      </div>

      <div className="right-panel">
        {tasks.length === 0 ? (
          <div className="empty">
            <h2>No Tasks Yet</h2>
          </div>
        ) : (
          tasks.map((task) => (
            <div
              className={`task-card ${
                task.completed ? "completed" : ""
              }`}
              key={task._id}
            >
              <div>
                <h2>{task.title}</h2>

                <p>{task.description}</p>

                <span className={`priority ${task.priority}`}>
                  {task.priority}
                </span>
              </div>

              <div className="actions">
                <button onClick={() => toggleComplete(task)}>
                  {task.completed ? "Undo" : "Done"}
                </button>

                <button onClick={() => editTask(task)}>
                  Edit
                </button>

                <button onClick={() => deleteTask(task._id)}>
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;