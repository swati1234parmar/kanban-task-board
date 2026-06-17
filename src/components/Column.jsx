import { createPortal } from "react-dom";
import { Droppable, Draggable } from "@hello-pangea/dnd";
import { AnimatePresence } from "framer-motion";
import TaskCard from "./TaskCard";
import "./Column.css";

function Column({ title, tasks, deleteTask }) {
  return (
    <Droppable droppableId={title}>
      {(provided) => (
        <div className="column" ref={provided.innerRef} {...provided.droppableProps}>
          <h2>{title === "todo" ? "To Do" : title === "progress" ? "In Progress" : "Done"}</h2>

          <div className="task-list">
            <AnimatePresence initial={false}>
              {tasks.map((task, index) => (
                <Draggable key={task.id} draggableId={String(task.id)} index={index}>
                  {(provided, snapshot) => {
                    const card = (
                      <div
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        {...provided.dragHandleProps}
                        style={{
                          ...provided.draggableProps.style,
                          zIndex: snapshot.isDragging ? 9999 : "auto",
                        }}
                        className={snapshot.isDragging ? "dragging" : ""}
                      >
                        <TaskCard
                          task={task}
                          deleteTask={deleteTask}
                          isDragging={snapshot.isDragging}
                        />
                      </div>
                    );

                    // Escape the column's stacking context (caused by
                    // backdrop-filter) by portaling the dragging card to body.
                    if (snapshot.isDragging) {
                      return createPortal(card, document.body);
                    }
                    return card;
                  }}
                </Draggable>
              ))}
            </AnimatePresence>
            {provided.placeholder}
          </div>
        </div>
      )}
    </Droppable>
  );
}

export default Column;