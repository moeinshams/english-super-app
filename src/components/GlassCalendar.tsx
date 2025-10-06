'use client';

import { useState } from 'react';

export default function GlassCalendar({
                                          sessions,
                                      }: {
    sessions: { date: string; title: string }[];
}) {
    const today = new Date();
    const [currentMonth] = useState(today.getMonth());
    const [currentYear] = useState(today.getFullYear());

    const startOfMonth = new Date(currentYear, currentMonth, 1);
    const endOfMonth = new Date(currentYear, currentMonth + 1, 0);

    const daysInMonth = endOfMonth.getDate();
    const startDay = startOfMonth.getDay();

    const dates: (Date | null)[] = [];

    for (let i = 0; i < startDay; i++) dates.push(null);
    for (let i = 1; i <= daysInMonth; i++) {
        dates.push(new Date(currentYear, currentMonth, i));
    }

    const weeks = [];
    for (let i = 0; i < dates.length; i += 7) {
        weeks.push(dates.slice(i, i + 7));
    }

    const isToday = (date: Date) =>
        date.getDate() === today.getDate() &&
        date.getMonth() === today.getMonth() &&
        date.getFullYear() === today.getFullYear();

    const formatDate = (date: Date) => date.toISOString().split('T')[0];

    const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    return (
        <div className="flex flex-col gap-4">
            <div className="flex justify-between items-center">
                <h2 className="text-lg font-semibold">
                    {new Date(currentYear, currentMonth).toLocaleString('en-US', {
                        month: 'long',
                    })}{' '}
                    {currentYear}
                </h2>
            </div>

            <div className="grid grid-cols-7 gap-2 text-center text-sm text-[#7d72ff]/80">
                {weekDays.map((d, i) => (
                    <div key={i}>{d}</div>
                ))}
            </div>

            <div className="grid grid-cols-7 gap-2 text-center">
                {weeks.map((week, wi) =>
                    week.map((date, di) => (
                        <div
                            key={`${wi}-${di}`}
                            className={`rounded-xl min-h-[70px] p-2 text-sm flex flex-col items-center justify-start gap-1
                ${date ? 'bg-white/10 backdrop-blur-sm hover:bg-white/20 transition' : ''}
                ${date && isToday(date) ? 'border border-[#7d72ff]' : ''}`}
                        >
                            <div className="font-medium">{date ? date.getDate() : ''}</div>
                            {date &&
                                sessions
                                    .filter((s) => s.date === formatDate(date))
                                    .slice(0, 2)
                                    .map((s, i) => (
                                        <div
                                            key={i}
                                            className="text-[10px] text-[#2e2e2e]/80 leading-tight text-center"
                                        >
                                            {s.title}
                                        </div>
                                    ))}
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}