'use client';

interface Recommendation {
    title: string;
    description: string;
    link?: string;
}

export default function GlassRecommendations({
                                                 items,
                                             }: {
    items: Recommendation[];
}) {
    return (
        <div className="flex flex-col gap-6">
            <h2 className="text-lg font-semibold">Recommended for You</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {items.map((item, i) => (
                    <div
                        key={i}
                        className="bg-white/10 backdrop-blur-sm p-4 rounded-xl shadow-sm flex items-start gap-4 hover:bg-white/20 transition"
                    >
                        <div className="flex-1">
                            <div className="font-semibold text-sm mb-1">{item.title}</div>
                            <div className="text-xs text-[#2e2e2e]/70">{item.description}</div>
                            {item.link && (
                                <a
                                    href={item.link}
                                    className="text-[#7d72ff] text-xs mt-1 inline-block hover:underline"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    View
                                </a>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}