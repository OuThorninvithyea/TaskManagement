import { useDraggable } from "@dnd-kit/core";
import { Clock, MoreHorizontal } from "lucide-react";

type Task = {
  id: string;
  title: string;
  status: string;
};

export function TaskCard({ task }: { task: Task }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } =
    useDraggable({
      id: task.id,
    });

  const style = transform
    ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
      }
    : undefined;

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className={`group relative glass-card p-4 rounded-xl cursor-grab active:cursor-grabbing transition-all duration-300 ${
        isDragging
          ? "z-50 opacity-90 scale-105 rotate-2 shadow-[0_0_30px_rgba(129,140,248,0.3)]"
          : "hover:border-indigo-500/30"
      }`}
    >
      <div className="flex items-start justify-between mb-2">
        <span className="text-[10px] uppercase tracking-wider text-indigo-300 font-bold bg-indigo-500/10 px-2 py-0.5 rounded-full border border-indigo-500/20">
          Design
        </span>
        <button className="text-slate-500 hover:text-white transition-colors">
          <MoreHorizontal className="w-4 h-4" />
        </button>
      </div>

      <p className="font-medium text-slate-100 mb-3 group-hover:text-white transition-colors">
        {task.title}
      </p>

      <div className="flex items-center justify-between text-slate-400 text-xs mt-2 pt-3 border-t border-white/5">
        <div className="flex items-center gap-1.5">
          <Clock className="w-3.5 h-3.5" />
          <span>2 days left</span>
        </div>
        <div className="flex -space-x-2">
          <div className="w-6 h-6 rounded-full bg-indigo-500 border-2 border-[#1e1e2e]" />
          <div className="w-6 h-6 rounded-full bg-purple-500 border-2 border-[#1e1e2e]" />
        </div>
      </div>

      {/* Hover Glow Effect */}
      <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-indigo-500/0 via-white/5 to-indigo-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
    </div>
  );
}
