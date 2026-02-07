"use client";

import { Plus, Trash2, Pencil } from "lucide-react";
import { useEffect, useState } from "react";

interface Achievement {
    year: string;
    title: string;
    org: string;
    description: string;
}

const INITIAL_ACHIEVEMENTS: Achievement[] = [
    { year: "2024", title: "Best Developer Award", org: "Tech Conference 2024", description: "Recognized for outstanding contribution to open source." },
    { year: "2023", title: "Senior Architect Promotion", org: "Global Tech Solutions", description: "Led the migration of legacy systems to microservices." },
    { year: "2022", title: "Hackathon Winner", org: "Global Hack 2022", description: "Built an AI-powered accessibility tool in 48 hours." },
];

export default function ManageAchievementsPage() {
    const [achievements, setAchievements] = useState<Achievement[]>([]);
    const [formData, setFormData] = useState<Achievement>({ year: "", title: "", org: "", description: "" });
    const [editIndex, setEditIndex] = useState<number | null>(null);
    const [msg, setMsg] = useState("");

    useEffect(() => {
        const saved = localStorage.getItem("achievements");
        if (saved) {
            setAchievements(JSON.parse(saved));
        } else {
            setAchievements(INITIAL_ACHIEVEMENTS);
            localStorage.setItem("achievements", JSON.stringify(INITIAL_ACHIEVEMENTS));
        }
    }, []);

    const saveAchievements = (updated: Achievement[]) => {
        localStorage.setItem("achievements", JSON.stringify(updated));
        setAchievements(updated);
    };

    const handleSubmit = () => {
        if (!formData.year || !formData.title) return;

        if (editIndex !== null) {
            // Update existing
            const updated = [...achievements];
            updated[editIndex] = formData;
            saveAchievements(updated);
            setMsg("Achievement updated successfully");
            setEditIndex(null);
        } else {
            // Add new
            const updated = [formData, ...achievements];
            saveAchievements(updated);
            setMsg("Achievement added successfully");
        }

        setFormData({ year: "", title: "", org: "", description: "" });
        setTimeout(() => setMsg(""), 3000);
    };

    const handleEdit = (index: number) => {
        setFormData(achievements[index]);
        setEditIndex(index);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleDelete = (index: number) => {
        if (confirm("Are you sure you want to delete this achievement?")) {
            const updated = achievements.filter((_, i) => i !== index);
            saveAchievements(updated);
            if (editIndex === index) {
                setEditIndex(null);
                setFormData({ year: "", title: "", org: "", description: "" });
            }
        }
    };

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h1 className="section-title" style={{ marginBottom: 0 }}>Achievements</h1>
                {editIndex !== null && (
                    <button
                        className="btn btn-outline"
                        onClick={() => {
                            setEditIndex(null);
                            setFormData({ year: "", title: "", org: "", description: "" });
                        }}
                    >
                        Cancel Edit
                    </button>
                )}
            </div>

            {msg && (
                <div style={{
                    background: 'rgba(34, 197, 94, 0.1)',
                    border: '1px solid var(--success)',
                    color: 'var(--success)',
                    padding: '0.75rem',
                    borderRadius: '8px',
                    marginBottom: '1.5rem',
                }}>
                    {msg}
                </div>
            )}

            <div className="card" style={{ marginBottom: '2rem' }}>
                <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>
                    {editIndex !== null ? 'Edit Achievement' : 'Add New'}
                </h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 2fr)', gap: '1rem', marginBottom: '1rem' }}>
                    <div>
                        <label className="label">Year</label>
                        <input
                            className="input"
                            placeholder="2024"
                            value={formData.year}
                            onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                        />
                    </div>
                    <div>
                        <label className="label">Title</label>
                        <input
                            className="input"
                            placeholder="Award Name"
                            value={formData.title}
                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        />
                    </div>
                </div>
                <div style={{ marginBottom: '1rem' }}>
                    <label className="label">Organization / Event</label>
                    <input
                        className="input"
                        placeholder="Organization Name"
                        value={formData.org}
                        onChange={(e) => setFormData({ ...formData, org: e.target.value })}
                    />
                </div>
                <div style={{ marginBottom: '1rem' }}>
                    <label className="label">Description</label>
                    <textarea
                        className="input"
                        placeholder="Short description..."
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        style={{ minHeight: '80px', resize: 'vertical' }}
                    />
                </div>
                <button className="btn btn-primary" onClick={handleSubmit}>
                    {editIndex !== null ? 'Update Achievement' : 'Add Achievement'}
                </button>
            </div>

            {/* List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {achievements.map((item, index) => (
                    <div key={index} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', padding: '1rem' }}>
                        <div>
                            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '0.5rem' }}>
                                <span style={{ fontWeight: 600, color: 'var(--primary)' }}>{item.year}</span>
                                <span style={{ fontSize: '1.1rem', color: 'var(--foreground)', fontWeight: 600 }}>{item.title}</span>
                            </div>
                            <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>{item.org}</div>
                            <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{item.description}</div>
                        </div>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                            <button
                                className="btn btn-outline"
                                style={{ padding: '0.4rem' }}
                                onClick={() => handleEdit(index)}
                            >
                                <Pencil size={16} />
                            </button>
                            <button
                                className="btn btn-outline"
                                style={{ padding: '0.4rem', color: 'var(--danger)', borderColor: 'transparant' }}
                                onClick={() => handleDelete(index)}
                            >
                                <Trash2 size={16} />
                            </button>
                        </div>
                    </div>
                ))}
                {achievements.length === 0 && (
                    <div style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: '2rem' }}>
                        No achievements found. Add one above!
                    </div>
                )}
            </div>
        </div>
    );
}
