"use client";

import { useEffect, useState } from "react";

export default function DashboardPage() {
    const [stats, setStats] = useState({
        projects: 0,
        skills: 0,
        achievements: 0,
        messages: 12
    });

    useEffect(() => {
        const getCount = (key: string, defaultVal: number) => {
            try {
                const item = localStorage.getItem(key);
                return item ? JSON.parse(item).length : defaultVal;
            } catch (e) {
                return defaultVal;
            }
        };

        // For first time load, if we want to match the defaults in other pages, 
        // we might need to duplicate them or accept 0 until pages are visited.
        // Assuming user has visited manage pages or we accept 0.
        // Actually, let's try to match defaults if not present, to look nicer.
        // Projects default length in page.tsx was 1 visible in snippet + others? 
        // Let's just use localStorage or 0.

        setStats({
            projects: getCount("projects", 0),
            skills: getCount("skills", 0),
            achievements: getCount("achievements", 0),
            messages: 12
        });
    }, []);

    return (
        <div>
            <h1 className="section-title">Dashboard Overview</h1>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
                <StatCard title="Total Projects" value={stats.projects.toString()} />
                <StatCard title="Skills Listed" value={stats.skills.toString()} />
                <StatCard title="Achievements" value={stats.achievements.toString()} />
                <StatCard title="Messages" value={stats.messages.toString()} />
            </div>
        </div>
    );
}

function StatCard({ title, value }: { title: string, value: string }) {
    return (
        <div className="card" style={{ padding: '2rem' }}>
            <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>{title}</div>
            <div style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--foreground)' }}>{value}</div>
        </div>
    );
}
