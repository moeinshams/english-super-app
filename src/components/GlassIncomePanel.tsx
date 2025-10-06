'use client';

interface IncomeData {
  month: string;
  amount: number;
}

interface GlassIncomePanelProps {
  data: IncomeData[];
}

export default function GlassIncomePanel({ data }: GlassIncomePanelProps) {
  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-lg font-semibold">Monthly Income</h2>
      <ul className="text-sm space-y-2">
        {data.map((entry, i) => (
          <li key={i}>💰 {entry.month}: ${entry.amount}</li>
        ))}
      </ul>
    </div>
  );
}
