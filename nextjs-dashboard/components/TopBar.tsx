import { Plus, Upload } from "lucide-react";

export default function TopBar() {
  return (
    <div className="flex items-center gap-3">
      <div className="text-lg font-semibold">Good morning, Admin 👋</div>
      <div className="ml-auto flex items-center gap-2">
        <button className="btn"><Upload className="mr-2" size={16}/>Upload Leads</button>
        <button className="btn bg-indigo-600 text-white border-indigo-600 hover:bg-indigo-500"><Plus className="mr-2" size={16}/>New Campaign</button>
      </div>
    </div>
  );
}
