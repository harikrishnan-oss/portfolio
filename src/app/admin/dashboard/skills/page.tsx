"use client";

import { Plus, X } from "lucide-react";
import { useEffect, useState } from "react";

const INITIAL_SKILLS = ["React", "Next.js", "TypeScript", "Node.js", "CSS"];

export default function ManageSkillsPage() {
    const [skills, setSkills] = useState<string[]>([]);
    const [newSkill, setNewSkill] = useState("");
    const [msg, setMsg] = useState("");

    useEffect(() => {
        const savedSkills = localStorage.getItem("skills");
        if (savedSkills) {
            setSkills(JSON.parse(savedSkills));
        } else {
            setSkills(INITIAL_SKILLS);
        }
    }, []);

    const saveSkills = (updatedSkills: string[]) => {
        localStorage.setItem("skills", JSON.stringify(updatedSkills));
        setSkills(updatedSkills);
        setMsg("Skills updated successfully!");
        setTimeout(() => setMsg(""), 3000);
    };

    const addSkill = (e: React.FormEvent) => {
        e.preventDefault();
        if (newSkill.trim() && !skills.includes(newSkill.trim())) {
            const updated = [...skills, newSkill.trim()];
            saveSkills(updated);
            setNewSkill("");
        }
    };

    const removeSkill = (skillToRemove: string) => {
        const updated = skills.filter(s => s !== skillToRemove);
        saveSkills(updated);
    };

    return (
        <div>
            <h1 className="section-title">Manage Skills</h1>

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
                <form onSubmit={addSkill} style={{ display: 'flex', gap: '1rem' }}>
                    <input
                        className="input"
                        placeholder="Add a new skill (e.g. GraphQL)"
                        value={newSkill}
                        onChange={(e) => setNewSkill(e.target.value)}
                    />
                    <button type="submit" className="btn btn-primary">
                        <Plus size={18} /> Add
                    </button>
                </form>
            </div>

            <div className="card">
                <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem', color: 'var(--foreground)' }}>Current Skills</h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8rem' }}>
                    {skills.map(skill => (
                        <div key={skill} style={{
                            background: 'var(--background)',
                            border: '1px solid var(--border)',
                            padding: '0.5rem 1rem',
                            borderRadius: '6px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            fontSize: '0.9rem'
                        }}>
                            {skill}
                            <button
                                onClick={() => removeSkill(skill)}
                                style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', display: 'flex' }}
                                className="hover:text-red-500"
                            >
                                <X size={14} />
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
