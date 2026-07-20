import { useEffect, useState, useCallback } from "react";
import api from "../api/taskApi";
import StatusFilter from "../components/StatusFilter";
import TaskList from "../components/TaskList";
import "../styles/home.css";

const Home = () => {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchTasks = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const url =
        filter === "all"
          ? "/tasks"
          : `/tasks?status=${filter}`;

      const { data } = await api.get(url);

      setTasks(data);
    } catch (err) {
      setError("Failed to fetch tasks.");
    } finally {
      setLoading(false);
    }
  }, [filter]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const toggleStatus = async (task) => {
    try {
      const newStatus =
        task.status === "pending"
          ? "completed"
          : "pending";

      await api.patch(`/tasks/${task.id}`, {
        status: newStatus,
      });

      setTasks((prev) =>
        prev.map((t) =>
          t.id === task.id
            ? { ...t, status: newStatus }
            : t
        )
      );
    } catch (err) {
      alert("Failed to update task.");
    }
  };

  return (
    <div className="container">
      <h1>Task Management</h1>

      <StatusFilter
        filter={filter}
        setFilter={setFilter}
      />

      {loading && <h3>Loading...</h3>}

      {error && <h3>{error}</h3>}

      {!loading && !error && (
        <TaskList
          tasks={tasks}
          toggleStatus={toggleStatus}
        />
      )}
    </div>
  );
};

export default Home;