import { useMemo } from "react";
import "./Dashboard.css";

function Dashboard({ tasks }) {
  const stats = useMemo(() => {
    return {
      total: tasks.length,

      todo: tasks.filter(
        (t) => t.status === "todo"
      ).length,

      progress: tasks.filter(
        (t) => t.status === "progress"
      ).length,

      done: tasks.filter(
        (t) => t.status === "done"
      ).length,

      high: tasks.filter(
        (t) => t.priority === "High"
      ).length,
    };
  }, [tasks]);

  return (
    <div className="stats">

      <div className="card">
        <h3>Total</h3>
        <h1>{stats.total}</h1>
      </div>

      <div className="card">
        <h3>To Do</h3>
        <h1>{stats.todo}</h1>
      </div>

      <div className="card">
        <h3>In Progress</h3>
        <h1>{stats.progress}</h1>
      </div>

      <div className="card">
        <h3>Done</h3>
        <h1>{stats.done}</h1>
      </div>

      <div className="card">
        <h3>High Priority</h3>
        <h1>{stats.high}</h1>
      </div>

    </div>
  );
}

export default Dashboard;