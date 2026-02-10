import { KanbanBoard } from "@/components/KanbanBoard";
import { getTasks } from "@/app/actions";

export default async function MyTasksPage() {
  const tasks = await getTasks();
  // Mock filter for "My Tasks" since we don't have auth yet
  // In a real app, we would filter by assignee_id from the session
  const myTasks = tasks.slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex flex-col gap-2 mb-8">
        <h1 className="text-4xl font-bold tracking-tight text-white">
          My Tasks
        </h1>
        <p className="text-slate-400">Tasks assigned to you</p>
      </div>

      <KanbanBoard initialTasks={myTasks} />
    </div>
  );
}
