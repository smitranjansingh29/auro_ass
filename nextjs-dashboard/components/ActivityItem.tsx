import { Circle } from "lucide-react";

export default function ActivityItem({
  color, title, meta, badge
}: { color: string; title: string; meta: string; badge?: string; }) {
  return (
    <div className="flex items-start gap-3 p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
      <Circle size={12} className={color} />
      <div className="flex-1">
        <div className="text-sm">{title}</div>
        <div className="text-xs text-slate-500">{meta}</div>
      </div>
      {badge && <span className="badge bg-indigo-50 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300">{badge}</span>}
    </div>
  );
}
