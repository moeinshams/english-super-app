'use client';

export default function GlassUpcomingSessions({
                                                  sessions,
                                              }: {
    sessions: { date: string; title: string }[];
}) {
    return (
        <div>
            <h2 className="text-lg font-semibold mb-2">Upcoming Sessions</h2>
            <ul className="text-sm space-y-1">
                {sessions.map((session, i) => (
                    <li key={i}>
                        📅 {session.date} – {session.title}
                    </li>
                ))}
            </ul>
        </div>
    );
}