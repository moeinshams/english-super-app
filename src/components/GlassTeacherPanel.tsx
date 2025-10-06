'use client';

export default function GlassTeacherPanel() {
    return (
        <div className="flex flex-col gap-4">
            <h2 className="text-lg font-semibold">Assigned Courses</h2>
            <ul className="text-sm space-y-2">
                <li>🗂️ IELTS Practice Group – Mon & Wed</li>
                <li>🗂️ Academic Writing – Tue & Thu</li>
                <li>🗂️ Business English – Fridays</li>
                <li>🗂️ Advanced Debate – Saturday</li>
                <li>🗂️ Pronunciation Bootcamp – Sundays</li>
            </ul>
        </div>
    );
}