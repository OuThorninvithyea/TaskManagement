import { User, Mail, Shield, Zap, CheckCircle, Clock } from "lucide-react";

export default function ProfilePage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header Profile Card */}
      <div className="glass-panel p-8 rounded-3xl flex items-center gap-8 relative overflow-hidden group">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        <div className="relative z-10 w-24 h-24 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 p-[2px]">
          <div className="w-full h-full rounded-full bg-[#0f0c29] flex items-center justify-center overflow-hidden">
            <User className="w-10 h-10 text-indigo-300" />
          </div>
        </div>

        <div className="relative z-10 flex-1">
          <h1 className="text-3xl font-bold text-white mb-1">Vithea</h1>
          <p className="text-indigo-200 mb-4">Senior Product Designer</p>
          <div className="flex gap-4">
            <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 text-xs text-slate-300 border border-white/10">
              <Mail className="w-3.5 h-3.5" /> vithea@example.com
            </span>
            <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
              <Shield className="w-3.5 h-3.5" /> Pro Plan
            </span>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          {
            label: "Efficiency",
            value: "94%",
            icon: Zap,
            color: "text-amber-400",
          },
          {
            label: "Completed",
            value: "128",
            icon: CheckCircle,
            color: "text-emerald-400",
          },
          {
            label: "Hours",
            value: "42.5",
            icon: Clock,
            color: "text-rose-400",
          },
        ].map((stat, i) => (
          <div
            key={i}
            className="glass-card p-6 rounded-2xl flex flex-col items-center justify-center text-center hover:bg-white/5 transition-all"
          >
            <stat.icon className={`w-8 h-8 ${stat.color} mb-3`} />
            <span className="text-3xl font-bold text-white mb-1">
              {stat.value}
            </span>
            <span className="text-sm text-slate-400 uppercase tracking-wider">
              {stat.label}
            </span>
          </div>
        ))}
      </div>

      {/* Activity Section */}
      <div className="glass-panel p-8 rounded-3xl">
        <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
          <Clock className="w-5 h-5 text-indigo-400" /> Recent Activity
        </h2>
        <div className="space-y-6">
          {[1, 2, 3].map((_, i) => (
            <div key={i} className="flex gap-4 items-start group">
              <div className="w-2 h-2 rounded-full bg-indigo-500 mt-2 group-hover:scale-150 transition-transform" />
              <div>
                <p className="text-slate-200">
                  Completed task{" "}
                  <span className="text-indigo-300 font-medium">
                    "Revamp Homepage UI"
                  </span>
                </p>
                <p className="text-xs text-slate-500 mt-1">2 hours ago</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
