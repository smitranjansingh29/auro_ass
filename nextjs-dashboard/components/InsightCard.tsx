export default function InsightCard({
  title, detail, level
}: { title: string; detail: string; level?: string; }) {
  return (
    <div className="card p-4 flex flex-col gap-3">
      <div className="text-sm text-slate-500">AI Insights & Suggestions</div>
      <div>
        <div className="font-medium">{title} {level && <span className="text-xs text-blue-500 align-middle">{level}</span>}</div>
        <div className="text-sm text-slate-600 dark:text-slate-400">{detail}</div>
      </div>
      <div className="flex gap-2">
        <button className="btn">Apply to Playbook</button>
        <button className="btn">View Data</button>
      </div>
    </div>
  );
}
