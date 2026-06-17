import { motion } from "framer-motion";
import "./TaskCard.css";

function TaskCard({ task, deleteTask, isDragging }) {
  return (
    <motion.div
      className="task-card"
      layout={!isDragging}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.85 }}
      whileHover={{ scale: 1.02 }}
      transition={{
        layout: { duration: 0.25, ease: "easeOut" },
        default: { duration: 0.2 },
      }}
    >
      <h4>{task.title}</h4>
      <p>Priority: {task.priority}</p>
      <button className="delete-btn" onClick={() => deleteTask(task.id)}>
        Delete
      </button>
    </motion.div>
  );
}

export default TaskCard;