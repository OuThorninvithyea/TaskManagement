"use client";

import { useState, useEffect } from "react";
import { DndContext, DragEndEvent, closestCorners } from "@dnd-kit/core";
import { updateTaskStatus } from "@/app/actions";
import { TaskColumn } from "@/components/TaskColumn";

export type Task = {
  id: string;
  title: string;
  status: string;
  description?: string;
};

const COLUMNS = ["Todo", "In Progress", "Done"];

export function KanbanBoard({ initialTasks }: { initialTasks: Task[] }) {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    setTasks(initialTasks);
  }, [initialTasks]);

  if (!isMounted) return null; // Prevent hydration mismatch

  if (!isMounted) return null; // Prevent hydration mismatch

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over) return;

    const activeId = active.id as string;
    const overId = over.id as string;

    // Find the container (column) of the over item
    // If over a column directly, use its id.
    // If over a card, find that card's status.
    let newStatus = overId;

    const overTask = tasks.find((t) => t.id === overId);
    if (overTask) {
      newStatus = overTask.status;
    } else if (!COLUMNS.includes(overId)) {
      // Should not happen if over is valid
      return;
    }

    const activeTask = tasks.find((t) => t.id === activeId);
    if (!activeTask || activeTask.status === newStatus) {
      return;
    }

    // Optimistic Update
    const updatedTasks = tasks.map((t) =>
      t.id === activeId ? { ...t, status: newStatus } : t,
    );
    setTasks(updatedTasks);

    // Call Server Action
    try {
      await updateTaskStatus(activeId, newStatus);
    } catch (error) {
      console.error("Failed to update task status", error);
      // Revert on error
      setTasks(tasks);
    }
  };

  return (
    <div className="flex gap-6 h-full pb-4 overflow-x-auto snap-x">
      <DndContext collisionDetection={closestCorners} onDragEnd={handleDragEnd}>
        {COLUMNS.map((col) => (
          <TaskColumn
            key={col}
            title={col}
            tasks={tasks.filter((t) => t.status === col)}
          />
        ))}
      </DndContext>
    </div>
  );
}
