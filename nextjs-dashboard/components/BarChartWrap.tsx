'use client';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'SaaS Demo v2', value: 13 },
  { name: '—', value: 8 },
  { name: '—', value: 15 },
  { name: 'Healthcare Connect', value: 9 }
];

export default function BarChartWrap() {
  return (
    <div className="card p-4">
      <div className="font-semibold mb-3">Top Performing Playbooks</div>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="value" radius={[8,8,0,0]} fill="#6366f1" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
