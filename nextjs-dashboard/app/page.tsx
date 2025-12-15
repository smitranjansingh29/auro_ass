"use client";

import { useState, useEffect } from "react";
import Sidebar from "@/components/Sidebar";
import TopBar from "@/components/TopBar";
import StatCard from "@/components/StatCard";
import LineChartWrap from "@/components/LineChartWrap";
import BarChartWrap from "@/components/BarChartWrap";
import ActivityItem from "@/components/ActivityItem";
import { Mail, MessageCircle, Calendar, Activity } from "lucide-react";

export default function Page() {
  // ---- Campaign Form State ----
  const [form, setForm] = useState({ name: "", objective: "", budget: "" });
  const [campaigns, setCampaigns] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // ---- Fetch Campaigns ----
  async function fetchCampaigns() {
    try {
      const res = await fetch("http://localhost:4000/campaigns");
      const data = await res.json();
      if (data.success) setCampaigns(data.campaigns);
      else setError("Failed to load campaigns");
    } catch (err) {
      console.error(err);
      setError("Unable to connect to backend.");
    }
  }

  useEffect(() => {
    fetchCampaigns();
  }, []);

  // ---- Submit Campaign ----
  async function handleSubmit(e: any) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("http://localhost:4000/campaigns", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.success) {
        setForm({ name: "", objective: "", budget: "" });
        fetchCampaigns();
      } else setError(data.message || "Failed to add campaign");
    } catch (err) {
      console.error(err);
      setError("Server connection failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen p-4 md:p-6">
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-[240px,1fr] gap-4">
        {/* Sidebar */}
        <Sidebar />

        {/* Dashboard Content */}
        <div className="flex flex-col gap-4">
          <TopBar />

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            <StatCard title="Emails Sent" value="12,340" change="8%" icon={<Mail size={18} />} />
            <StatCard title="Replies" value="1,240" change="12%" icon={<MessageCircle size={18} />} />
            <StatCard title="Meetings Booked" value="123" change="15%" icon={<Calendar size={18} />} />
            <StatCard title="Reply Rate" value="10.1%" change="2.3%" icon={<Activity size={18} />} />
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <LineChartWrap />
            <BarChartWrap />
          </div>

          {/* AI Activity Stream */}
          <div className="card p-4">
            <div className="font-semibold mb-3">
              AI Activity Stream <span className="text-xs text-blue-500 align-middle">Live</span>
            </div>
            <div className="flex flex-col gap-3">
              <ActivityItem color="text-blue-500" title="Generated 42 drafts using Playbook v1.0" meta="2 min ago — In progress" />
              <ActivityItem color="text-green-500" title="Identified 6 positive replies from recent campaigns" meta="8 min ago" />
              <ActivityItem color="text-indigo-500" title="Recommends adjusting Follow-up #2 timing" meta="15 min ago" badge="Needs Review" />
              <ActivityItem color="text-amber-500" title="Flagged 12 low-quality emails for your review" meta="22 min ago — Action required" />
              <ActivityItem color="text-rose-500" title="Paused sending due to inbox warming schedule" meta="1 hour ago" />
            </div>
          </div>

          {/* Insights & Activity */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* AI Insights */}
            <div className="card p-4">
              <div className="text-sm text-slate-500 mb-2">AI Insights & Suggestions</div>
              <div className="space-y-3">
                <div className="p-3 rounded-xl border border-slate-200 dark:border-slate-800">
                  <div className="font-medium">
                    Follow-up #2 at Day 4 performs best <span className="text-xs text-blue-500">High</span>
                  </div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">
                    Your Day-4 follow-up got 26% more replies. Consider moving other follow-ups earlier.
                  </div>
                  <div className="mt-2 flex gap-2">
                    <button className="btn">Apply to Playbook</button>
                    <button className="btn">View Data</button>
                  </div>
                </div>

                <div className="p-3 rounded-xl border border-slate-200 dark:border-slate-800">
                  <div className="font-medium">
                    Subject lines under 7 words drive 18% more opens <span className="text-xs text-blue-500">High</span>
                  </div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">
                    Short, direct subject lines are working better across all campaigns.
                  </div>
                  <div className="mt-2 flex gap-2">
                    <button className="btn">Apply to Playbook</button>
                    <button className="btn">View Data</button>
                  </div>
                </div>

                <div className="p-3 rounded-xl border border-slate-200 dark:border-slate-800">
                  <div className="font-medium">
                    Tuesday 10 AM sends show highest engagement <span className="text-xs text-blue-500">Medium</span>
                  </div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">
                    Emails sent on Tuesday mornings have a 22% higher open rate.
                  </div>
                  <div className="mt-2 flex gap-2">
                    <button className="btn">Apply to Playbook</button>
                    <button className="btn">View Data</button>
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="card p-4">
              <div className="font-semibold mb-2">Recent Activity</div>
              <ul className="space-y-3 text-sm">
                <li className="flex justify-between"><span>• Email sent to John @Acme</span><span className="text-slate-500">2h ago</span></li>
                <li className="flex justify-between"><span>• Meeting booked with Alice @XYZ Corp</span><span className="text-slate-500">3h ago</span></li>
                <li className="flex justify-between"><span>• Reply received from Sarah @TechCo</span><span className="text-slate-500">4h ago</span></li>
                <li className="flex justify-between"><span>• Campaign “SaaS Outreach” paused</span><span className="text-slate-500">5h ago</span></li>
                <li className="flex justify-between"><span>• Email bounced: invalid@example.com</span><span className="text-slate-500">6h ago</span></li>
              </ul>
              <div className="mt-6">
                <div className="text-xs text-slate-500 mb-1">Monthly Email Usage</div>
                <div className="h-3 rounded-full bg-slate-200 dark:bg-slate-800">
                  <div className="h-3 rounded-full bg-indigo-500" style={{ width: "83%" }} />
                </div>
                <div className="text-right text-xs text-slate-500 mt-1">2,500 / 3,000</div>
              </div>
              <div className="mt-3 flex justify-end">
                <button className="btn">Upgrade Plan</button>
              </div>
            </div>
          </div>

          {/* ---- Campaign Form Section ---- */}
          <div className="card p-4 mt-6">
            <h2 className="font-semibold text-lg mb-2">Create New Campaign</h2>
            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              <input
                placeholder="Campaign Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="border p-2 rounded-xl"
              />
              <input
                placeholder="Objective"
                value={form.objective}
                onChange={(e) => setForm({ ...form, objective: e.target.value })}
                className="border p-2 rounded-xl"
              />
              <input
                placeholder="Budget ($)"
                value={form.budget}
                onChange={(e) => setForm({ ...form, budget: e.target.value })}
                className="border p-2 rounded-xl"
              />
              <button
                type="submit"
                disabled={loading}
                className="btn bg-indigo-600 text-white"
              >
                {loading ? "Saving..." : "Save Campaign"}
              </button>
            </form>

            {error && <p className="text-red-600 text-sm mt-2">{error}</p>}

            {/* Campaign List */}
            {campaigns.length > 0 && (
              <div className="mt-4">
                <h3 className="font-medium mb-2">All Campaigns</h3>
                <ul className="space-y-2 text-sm">
                  {campaigns.map((c) => (
                    <li key={c.id} className="p-2 border rounded-xl">
                      <b>{c.name}</b> — {c.objective} (${c.budget})
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}


// import Sidebar from "@/components/Sidebar";
// import TopBar from "@/components/TopBar";
// import StatCard from "@/components/StatCard";
// import LineChartWrap from "@/components/LineChartWrap";
// import BarChartWrap from "@/components/BarChartWrap";
// import ActivityItem from "@/components/ActivityItem";
// import { Mail, MessageCircle, Calendar, Activity } from "lucide-react";

// export default function Page() {
//   return (
//     <main className="min-h-screen p-4 md:p-6">
//       <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-[240px,1fr] gap-4">
//         <Sidebar />
//         <div className="flex flex-col gap-4">
//           <TopBar />

//           {/* Stats */}
//           <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
//             <StatCard title="Emails Sent" value="12,340" change="8%" icon={<Mail size={18}/>} />
//             <StatCard title="Replies" value="1,240" change="12%" icon={<MessageCircle size={18}/>} />
//             <StatCard title="Meetings Booked" value="123" change="15%" icon={<Calendar size={18}/>} />
//             <StatCard title="Reply Rate" value="10.1%" change="2.3%" icon={<Activity size={18}/>} />
//           </div>

//           {/* Charts */}
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
//             <LineChartWrap />
//             <BarChartWrap />
//           </div>

//           {/* AI Activity Stream */}
//           <div className="card p-4">
//             <div className="font-semibold mb-3">AI Activity Stream <span className="text-xs text-blue-500 align-middle">Live</span></div>
//             <div className="flex flex-col gap-3">
//               <ActivityItem color="text-blue-500" title="Generated 42 drafts using Playbook v1.0" meta="2 min ago — In progress" />
//               <ActivityItem color="text-green-500" title="Identified 6 positive replies from recent campaigns" meta="8 min ago" />
//               <ActivityItem color="text-indigo-500" title="Recommends adjusting Follow-up #2 timing" meta="15 min ago" badge="Needs Review" />
//               <ActivityItem color="text-amber-500" title="Flagged 12 low‑quality emails for your review" meta="22 min ago — Action required" />
//               <ActivityItem color="text-rose-500" title="Paused sending due to inbox warming schedule" meta="1 hour ago" />
//             </div>
//           </div>

//           {/* Insights */}
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
//             <div className="card p-4">
//               <div className="text-sm text-slate-500 mb-2">AI Insights & Suggestions</div>
//               <div className="space-y-3">
//                 <div className="p-3 rounded-xl border border-slate-200 dark:border-slate-800">
//                   <div className="font-medium">Follow-up #2 at Day 4 performs best <span className="text-xs text-blue-500">High</span></div>
//                   <div className="text-sm text-slate-600 dark:text-slate-400">Your Day‑4 follow‑up got 26% more replies. Consider moving other follow‑ups earlier.</div>
//                   <div className="mt-2 flex gap-2"><button className="btn">Apply to Playbook</button><button className="btn">View Data</button></div>
//                 </div>
//                 <div className="p-3 rounded-xl border border-slate-200 dark:border-slate-800">
//                   <div className="font-medium">Subject lines under 7 words drive 18% more opens <span className="text-xs text-blue-500">High</span></div>
//                   <div className="text-sm text-slate-600 dark:text-slate-400">Short, direct subject lines are working better across all campaigns.</div>
//                   <div className="mt-2 flex gap-2"><button className="btn">Apply to Playbook</button><button className="btn">View Data</button></div>
//                 </div>
//                 <div className="p-3 rounded-xl border border-slate-200 dark:border-slate-800">
//                   <div className="font-medium">Tuesday 10 AM sends show highest engagement <span className="text-xs text-blue-500">Medium</span></div>
//                   <div className="text-sm text-slate-600 dark:text-slate-400">Emails sent on Tuesday mornings have a 22% higher open rate.</div>
//                   <div className="mt-2 flex gap-2"><button className="btn">Apply to Playbook</button><button className="btn">View Data</button></div>
//                 </div>
//               </div>
//             </div>

//             {/* Recent Activity */}
//             <div className="card p-4">
//               <div className="font-semibold mb-2">Recent Activity</div>
//               <ul className="space-y-3 text-sm">
//                 <li className="flex justify-between"><span>• Email sent to John @Acme</span><span className="text-slate-500">2h ago</span></li>
//                 <li className="flex justify-between"><span>• Meeting booked with Alice @XYZ Corp</span><span className="text-slate-500">3h ago</span></li>
//                 <li className="flex justify-between"><span>• Reply received from Sarah @TechCo</span><span className="text-slate-500">4h ago</span></li>
//                 <li className="flex justify-between"><span>• Campaign “SaaS Outreach” paused</span><span className="text-slate-500">5h ago</span></li>
//                 <li className="flex justify-between"><span>• Email bounced: invalid@example.com</span><span className="text-slate-500">6h ago</span></li>
//               </ul>
//               <div className="mt-6">
//                 <div className="text-xs text-slate-500 mb-1">Monthly Email Usage</div>
//                 <div className="h-3 rounded-full bg-slate-200 dark:bg-slate-800">
//                   <div className="h-3 rounded-full bg-indigo-500" style={{ width: "83%" }} />
//                 </div>
//                 <div className="text-right text-xs text-slate-500 mt-1">2,500 / 3,000</div>
//               </div>
//               <div className="mt-3 flex justify-end">
//                 <button className="btn">Upgrade Plan</button>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </main>
//   );
// }
