import React from "react";

const TaskCard = ({ task, toggleStatus }) => {
  return (
    <div className="task-card">
      <h3>{task.title}</h3>

      <p>
        <strong>Status:</strong> {task.status}
      </p>

      <p>
        <strong>Priority:</strong> {task.priority}
      </p>

      <button onClick={() => toggleStatus(task)}>
        Mark as {task.status === "pending" ? "Completed" : "Pending"}
      </button>
    </div>
  );
};

export default React.memo(TaskCard);