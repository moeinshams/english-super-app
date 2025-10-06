'use client';

import GlassButton from './GlassButton';

interface GlassProfileProps {
    user: { name: string; role: string };
    onLogout: () => void;
}

export default function GlassProfile({ user, onLogout }: GlassProfileProps) {
    return (
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center">
            <img
                src="images/placeholder2.png"
                alt="avatar"
                className="w-18 h-18 mx-auto mb-4 rounded-full border-white shadow-md object-cover margin-top 18"
            />
            <h2 className="text-xl font-bold mb-1">{user.name}</h2>
            <span className="inline-block text-sm font-semibold px-4 py-[6px] rounded-full text-[#7d72ff] border border-[#c8c8ff] bg-white/10 backdrop-blur-md shadow-[inset_0_1px_1px_rgba(255,255,255,0.5),0_2px_8px_rgba(125,114,255,0.12)]">
        {user.role.toUpperCase()}
      </span>
            <p className="text-sm text-gray-700 mt-4">
                {user.role === 'teacher'
                    ? 'Manage your availability, review bookings, and message students.'
                    : 'Browse available courses and continue your learning path.'}
            </p>

            <GlassButton onClick={onLogout} className="w-full mt-6">
                Sign Out
            </GlassButton>
        </div>
    );
}