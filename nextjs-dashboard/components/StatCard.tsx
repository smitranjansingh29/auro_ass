import { ReactNode } from "react";

export default function StatCard({
  title, value, change, icon
}: { title: string; value: string; change: string; icon: ReactNode }) {
  return (
    <div className="stat">
      <div className="flex items-center gap-3">
        <div className="size-10 grid place-items-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-300">
          {icon}
        </div>
        <div>
          <div className="text-xs text-slate-500">{title}</div>
          <div className="text-xl font-semibold">{value}</div>
        </div>
      </div>
      <div className="text-emerald-600 text-sm font-medium">+{change}</div>
    </div>
  );
}
