import TaskCard from "./TaskCard";

const TaskList = ({ tasks, toggleStatus }) => {
  return (
    <div className="task-grid">
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          toggleStatus={toggleStatus}
        />
      ))}
    </div>
  );
};

export default TaskList;