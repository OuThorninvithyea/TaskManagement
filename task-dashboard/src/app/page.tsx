import { KanbanBoard } from "@/components/KanbanBoard";
import { getTasks, createTask } from "./actions";
import { Search, Bell, Plus, Filter } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function Home() {
  const tasks = await getTasks();

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <header className="flex items-center justify-between glass-panel p-4 rounded-2xl mb-8">
        <div className="flex items-center gap-4">
          <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
            Project Board
          </h2>
          <span className="hidden md:inline-flex h-6 w-px bg-white/10 mx-2"></span>
          <div className="flex -space-x-2">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="w-8 h-8 rounded-full border-2 border-[#1e1e2e] bg-slate-700"
              />
            ))}
            <div className="w-8 h-8 rounded-full border-2 border-[#1e1e2e] bg-slate-800 flex items-center justify-center text-xs text-white">
              +4
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative hidden md:block">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search tasks..."
              className="bg-black/20 border border-white/10 rounded-xl pl-10 pr-4 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 w-64 placeholder:text-slate-500"
            />
          </div>
          <button className="p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full shadow-[0_0_8px_rgba(244,63,94,0.6)]"></span>
          </button>
        </div>
      </header>

      {/* Controls & Board */}
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <div className="flex gap-2">
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 text-sm text-slate-300 transition-colors">
              <Filter className="w-4 h-4" />
              Filter
            </button>
            <button className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 text-sm text-slate-300 transition-colors">
              Sort by: Date
            </button>
          </div>

          <form action={createTask} className="flex gap-2">
            <input
              type="text"
              name="title"
              placeholder="Add a new task..."
              className="bg-indigo-500/10 border border-indigo-500/30 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 w-64 placeholder:text-indigo-300/50"
              required
            />
            <input type="hidden" name="description" value="" />
            <button
              type="submit"
              className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2 rounded-lg font-medium transition-all shadow-[0_0_20px_-5px_rgba(79,70,229,0.5)] hover:shadow-[0_0_25px_-5px_rgba(79,70,229,0.8)]"
            >
              <Plus className="w-4 h-4" />
              New Task
            </button>
          </form>
        </div>

        {/* Kanban Board Area */}
        <div className="h-[calc(100vh-16rem)] overflow-x-auto pb-4">
          <KanbanBoard initialTasks={tasks || []} />
        </div>
      </div>
    </div>
  );
}
