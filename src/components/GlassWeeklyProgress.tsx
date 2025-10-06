'use client';

import { useState } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

const sampleData = {
  weekly: [
    { day: 'Mon', score: 20 },
    { day: 'Tue', score: 40 },
    { day: 'Wed', score: 30 },
    { day: 'Thu', score: 60 },
    { day: 'Fri', score: 50 },
    { day: 'Sat', score: 70 },
    { day: 'Sun', score: 90 },
  ],
  monthly: Array.from({ length: 30 }, (_, i) => ({
    day: `D${i + 1}`,
    score: Math.round(Math.random() * 100),
  })),
  lifetime: Array.from({ length: 12 }, (_, i) => ({
    day: `M${i + 1}`,
    score: Math.round(Math.random() * 100),
  })),
};

export default function GlassWeeklyProgress() {
  const [range, setRange] = useState<'weekly' | 'monthly' | 'lifetime'>(
    'weekly'
  );

  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-semibold">Your Progress</h2>
        <select
          value={range}
          onChange={(e) =>
            setRange(e.target.value as 'weekly' | 'monthly' | 'lifetime')
          }
          className="bg-white/10 backdrop-blur-sm text-sm px-3 py-1 rounded-lg text-[#2e2e2e] hover:bg-white/20 transition"
        >
          <option value="weekly">Weekly</option>
          <option value="monthly">Monthly</option>
          <option value="lifetime">Lifetime</option>
        </select>
      </div>

      <ResponsiveContainer width="100%" height={200}>
        <LineChart data={sampleData[range]}>
          <XAxis dataKey="day" stroke="#7d72ff" />
          <YAxis stroke="#7d72ff" />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="score"
            stroke="#7d72ff"
            strokeWidth={2}
            dot={{ r: 4, fill: '#7d72ff' }}
            activeDot={{ r: 6, fill: '#7d72ff' }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
