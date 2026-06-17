import "./App.css";

import { useEffect, useState, useCallback } from "react";

import useTasks from "./hooks/useTasks";
import useTheme from "./hooks/useTheme";

import Board from "./components/Board";
import SearchBar from "./components/SearchBar";
import AddTaskModal from "./components/AddTaskModal";
import Dashboard from "./components/Dashboard";

function App() {
  const { tasks, setTasks, loading} = useTasks();
  const { dark, setDark,} = useTheme();
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleShortcut = (e) => {
        if (
          e.ctrlKey &&
          e.key.toLowerCase() ===
            "n"
        ) {
          e.preventDefault();

          setOpen(true);
        }
      };

    window.addEventListener(
      "keydown",
      handleShortcut
    );

    return () =>
      window.removeEventListener(
        "keydown",
        handleShortcut
      );
  }, []);

  const addTask =
    useCallback(
      (task) => {
        setTasks(
          (prev) => [
            task,
            ...prev,
          ]
        );

        setOpen(false);
      },

      [setTasks]
    );

  const deleteTask =
    useCallback(
      (taskId) => {
        setTasks(
          (prev) =>
            prev.filter(( task) =>task.id !== taskId)
        );
      },

      [setTasks]
    );

  const filteredTasks =
    tasks.filter(
      (task) => task.title.toLowerCase().includes(search.toLowerCase())
    );

  if (loading) {
    return (
      <div className="loading">
        Loading...
      </div>
    );
  }

  return (
    <div className="app">
      <header className="header">
        <h1>
          Kanban Board
        </h1>

        <button
          className="theme-btn"
          onClick={() =>
            setDark(
              !dark
            )
          }
        >
          {dark  ? "☀️": "🌙"}
        </button>
      </header>

      <Dashboard
        tasks={tasks}
      />

      <section className="top">

        <SearchBar
          search={search}
          setSearch={setSearch}
        />

        <button
          className="add-btn"
          onClick={() =>setOpen(true)}
        >
          + Add Task
        </button>

      </section>

      <Board
        tasks={filteredTasks}
        setTasks={setTasks}
        deleteTask={deleteTask}
      />

      <AddTaskModal
        open={open}
        setOpen={setOpen}
        addTask={addTask}
      />

    </div>
  );
}

export default App;