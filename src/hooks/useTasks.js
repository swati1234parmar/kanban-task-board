import { useEffect, useState } from "react";
import { getTasks } from "../services/api";

export default function useTasks() {
  const [tasks, setTasks] = useState(() => {
    const saved =
      localStorage.getItem(
        "kanbanTasks"
      );

    return saved
      ? JSON.parse(saved)
      : [];
  });

  const [loading, setLoading] =
    useState(
      tasks.length === 0
    );

  useEffect(() => {
    async function fetchData() {
      if (
        tasks.length > 0
      ) {
        setLoading(
          false
        );

        return;
      }

      try {
        const data =
          await getTasks();

        const formatted =
          data.map(
            (task) => ({
              id: task.id,

              title:
                task.title,

              priority:
                "Low",

              status:
                task.completed
                  ? "done"
                  : "todo",
            })
          );

        setTasks(
          formatted
        );
      } catch (
        error
      ) {
        console.log(
          error
        );
      } finally {
        setLoading(
          false
        );
      }
    }

    fetchData();
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "kanbanTasks",

      JSON.stringify(
        tasks
      )
    );
  }, [tasks]);

  return {
    tasks,
    setTasks,
    loading,
  };
}