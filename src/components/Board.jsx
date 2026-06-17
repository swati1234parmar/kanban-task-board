import { DragDropContext } from "@hello-pangea/dnd";
import Column from "./Column";
import "./Board.css";

function Board({ tasks, setTasks, deleteTask }) {
  const columns = {
    todo: tasks.filter((t) => t.status === "todo"),
    progress: tasks.filter((t) => t.status === "progress"),
    done: tasks.filter((t) => t.status === "done"),
  };

  function onDragEnd(result) {
    const { source, destination } = result;
    if (!destination) return;
    if (source.droppableId === destination.droppableId && source.index === destination.index) return;

    setTasks((prev) => {
      const sourceList = prev.filter((t) => t.status === source.droppableId);
      const movedTask = sourceList[source.index];
      if (!movedTask) return prev;

      const rest = prev.filter((t) => t.id !== movedTask.id);
      const updatedTask = { ...movedTask, status: destination.droppableId };

      const destList = rest.filter((t) => t.status === destination.droppableId);
      const anchor = destList[destination.index];

      if (!anchor) {
        const lastIdx = rest.reduce(
          (acc, t, i) => (t.status === destination.droppableId ? i : acc),
          -1
        );
        rest.splice(lastIdx + 1, 0, updatedTask);
      } else {
        const insertIdx = rest.findIndex((t) => t.id === anchor.id);
        rest.splice(insertIdx, 0, updatedTask);
      }

      return rest;
    });
  }

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="board">
        {Object.entries(columns).map(([key, value]) => (
          <Column key={key} title={key} tasks={value} deleteTask={deleteTask} />
        ))}
      </div>
    </DragDropContext>
  );
}

export default Board;