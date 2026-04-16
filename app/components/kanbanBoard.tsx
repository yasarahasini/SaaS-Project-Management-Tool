"use client";

import {
  DragDropContext,
  Droppable,
  Draggable,
} from "@hello-pangea/dnd";
import { useState } from "react";

const initialData = {
  todo: [],
  inprogress: [],
  done: [],
};

export default function KanbanBoard() {
  const [columns, setColumns] = useState(initialData);

  const onDragEnd = (result: any) => {
    if (!result.destination) return;

    const source =
      columns[result.source.droppableId as keyof typeof columns];
    const dest =
      columns[result.destination.droppableId as keyof typeof columns];

    const [removed] = source.splice(result.source.index, 1);
    dest.splice(result.destination.index, 0, removed);

    setColumns({ ...columns });
  };

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="grid grid-cols-3 gap-4 p-5">
        {Object.entries(columns).map(([key, tasks]) => (
          <Droppable droppableId={key} key={key}>
            {(provided) => (
              <div
                ref={provided.innerRef}
                {...provided.droppableProps}
                className="bg-gray-100 p-3 rounded"
              >
                <h2 className="font-bold">{key}</h2>

                {tasks.map((task: any, index) => (
                  <Draggable
                    key={task._id}
                    draggableId={task._id}
                    index={index}
                  >
                    {(provided) => (
                      <div
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        {...provided.dragHandleProps}
                        className="bg-white p-2 mt-2 rounded shadow"
                      >
                        {task.title}
                      </div>
                    )}
                  </Draggable>
                ))}

                {provided.placeholder}
              </div>
            )}
          </Droppable>
        ))}
      </div>
    </DragDropContext>
  );
}