import { useDroppable } from "@dnd-kit/core";
import { TaskCard } from "@/components/TaskCard";

type Task = {
  id: string;
  title: string;
  status: string;
};

export function TaskColumn({ title, tasks }: { title: string; tasks: Task[] }) {
  const { setNodeRef, isOver } = useDroppable({
    id: title,
  });

  const getColumnColor = (t: string) => {
    switch (t) {
      case "Todo":
        return "bg-rose-500/10 text-rose-300 border-rose-500/20";
      case "In Progress":
        return "bg-amber-500/10 text-amber-300 border-amber-500/20";
      case "Done":
        return "bg-emerald-500/10 text-emerald-300 border-emerald-500/20";
      default:
        return "bg-slate-500/10 text-slate-300 border-slate-500/20";
    }
  };

  return (
    <div
      ref={setNodeRef}
      className={`flex-1 min-w-[320px] rounded-2xl p-4 flex flex-col gap-4 transition-colors duration-300 border border-white/5 ${
        isOver ? "bg-white/5 ring-2 ring-indigo-500/30" : "bg-black/20"
      }`}
    >
      <div className="flex items-center justify-between mb-2 p-1">
        <h3 className="font-bold text-slate-200 tracking-wide">{title}</h3>
        <span
          className={`px-2.5 py-1 rounded-lg text-xs font-bold border ${getColumnColor(title)} shadow-[0_0_15px_-5px_currentColor]`}
        >
          {tasks.length}
        </span>
      </div>

      <div className="flex flex-col gap-3 overflow-y-auto pr-1">
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} />
        ))}
        {tasks.length === 0 && (
          <div className="h-24 rounded-xl border-2 border-dashed border-white/10 flex items-center justify-center text-slate-600 text-sm italic">
            Drop tasks here
          </div>
        )}
      </div>
    </div>
  );
}
