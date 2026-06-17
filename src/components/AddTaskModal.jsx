import { useState } from "react";
import "./AddTaskModal.css";

function AddTaskModal({ open, setOpen, addTask }) {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("Medium");

  if (!open) return null;

  function handleSubmit() {
    if (!title.trim()) {
      alert("Task title is required");
      return;
    }

    addTask({
      id: Date.now(),
      title,
      priority,
      status: "todo",
    });

    setTitle("");
    setPriority("Medium");
    setOpen(false);
  }

  function closeModal() {
    setTitle("");
    setPriority("Medium");
    setOpen(false);
  }

  return (
    <div className="modal" onClick={closeModal}>
      <div
        className="modal-box"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="close-btn"
          onClick={closeModal}
        >
          ✕
        </button>

        <h2>Add Task</h2>

        <input
          type="text"
          placeholder="Enter task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>

        <button onClick={handleSubmit}>
          Create Task
        </button>
      </div>
    </div>
  );
}

export default AddTaskModal;