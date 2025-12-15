'use client';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const data = [
  { name: 'Mon', emails: 320, meetings: 5, replies: 18 },
  { name: 'Tue', emails: 300, meetings: 6, replies: 16 },
  { name: 'Wed', emails: 340, meetings: 7, replies: 17 },
  { name: 'Thu', emails: 360, meetings: 8, replies: 19 },
  { name: 'Fri', emails: 370, meetings: 6, replies: 18 },
  { name: 'Sat', emails: 210, meetings: 3, replies: 8 },
  { name: 'Sun', emails: 150, meetings: 2, replies: 6 },
];

export default function LineChartWrap() {
  return (
    <div className="card p-4">
      <div className="font-semibold mb-3">Engagement Over Time</div>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="emails" stroke="#6366f1" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="meetings" stroke="#22c55e" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="replies" stroke="#0ea5e9" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
