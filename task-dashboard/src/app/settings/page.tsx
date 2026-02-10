"use client";
import {
  Bell,
  Moon,
  Shield,
  Smartphone,
  Globe,
  ChevronRight,
} from "lucide-react";
import { useState } from "react";

export default function SettingsPage() {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(true);

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <h1 className="text-3xl font-bold text-white mb-8">Settings</h1>

      {/* Account Section */}
      <section className="space-y-4">
        <h2 className="text-sm uppercase tracking-wider text-slate-400 font-semibold px-2">
          Account
        </h2>
        <div className="glass-panel p-2 rounded-2xl overflow-hidden">
          <SettingItem icon={Shield} label="Security & Privacy" />
          <SettingItem
            icon={Globe}
            label="Language & Region"
            value="English (US)"
          />
        </div>
      </section>

      {/* Preferences Section */}
      <section className="space-y-4">
        <h2 className="text-sm uppercase tracking-wider text-slate-400 font-semibold px-2">
          Preferences
        </h2>
        <div className="glass-panel p-2 rounded-2xl overflow-hidden">
          <div className="flex items-center justify-between p-4 hover:bg-white/5 transition-colors rounded-xl">
            <div className="flex items-center gap-4">
              <div className="p-2 rounded-lg bg-indigo-500/20 text-indigo-400">
                <Moon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-white font-medium">Dark Mode</p>
                <p className="text-sm text-slate-400">
                  Use the Aurora dark theme
                </p>
              </div>
            </div>
            <Toggle checked={darkMode} onChange={setDarkMode} />
          </div>

          <div className="flex items-center justify-between p-4 hover:bg-white/5 transition-colors rounded-xl">
            <div className="flex items-center gap-4">
              <div className="p-2 rounded-lg bg-rose-500/20 text-rose-400">
                <Bell className="w-5 h-5" />
              </div>
              <div>
                <p className="text-white font-medium">Notifications</p>
                <p className="text-sm text-slate-400">Receive app alerts</p>
              </div>
            </div>
            <Toggle checked={notifications} onChange={setNotifications} />
          </div>
        </div>
      </section>

      {/* App Section */}
      <section className="space-y-4">
        <h2 className="text-sm uppercase tracking-wider text-slate-400 font-semibold px-2">
          Application
        </h2>
        <div className="glass-panel p-2 rounded-2xl overflow-hidden">
          <SettingItem icon={Smartphone} label="Mobile App" />
          <div className="p-4 text-center">
            <p className="text-xs text-slate-500">
              TaskDashboard v1.0.0 (Build 2024.1)
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

function SettingItem({
  icon: Icon,
  label,
  value,
}: {
  icon: any;
  label: string;
  value?: string;
}) {
  return (
    <div className="flex items-center justify-between p-4 hover:bg-white/5 transition-colors rounded-xl cursor-pointer group">
      <div className="flex items-center gap-4">
        <div className="p-2 rounded-lg bg-slate-700/50 text-slate-300 group-hover:text-white group-hover:bg-slate-600 transition-colors">
          <Icon className="w-5 h-5" />
        </div>
        <p className="text-slate-200 group-hover:text-white transition-colors font-medium">
          {label}
        </p>
      </div>
      <div className="flex items-center gap-2">
        {value && <span className="text-sm text-slate-400">{value}</span>}
        <ChevronRight className="w-4 h-4 text-slate-600 group-hover:text-slate-400" />
      </div>
    </div>
  );
}

function Toggle({
  checked,
  onChange,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <button
      onClick={() => onChange(!checked)}
      className={`w-12 h-6 rounded-full transition-colors relative ${checked ? "bg-indigo-500" : "bg-slate-700"}`}
    >
      <div
        className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform duration-200 ${checked ? "left-7" : "left-1"}`}
      />
    </button>
  );
}
