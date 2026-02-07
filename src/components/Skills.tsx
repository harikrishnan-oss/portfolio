"use client";

import { useEffect, useState } from "react";

const DEFAULT_SKILLS = [
    "React", "Next.js", "TypeScript", "JavaScript", "HTML5", "CSS3",
    "Node.js", "Express", "PostgreSQL", "MongoDB",
    "Git", "Docker", "AWS", "Figma", "Tailwind CSS"
];

export default function Skills() {
    const [skills, setSkills] = useState(DEFAULT_SKILLS);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        const savedSkills = localStorage.getItem("skills");
        if (savedSkills) {
            try {
                setSkills(JSON.parse(savedSkills));
            } catch (e) {
                console.error("Failed to parse skills from localStorage", e);
            }
        }
    }, []);

    return (
        <section id="skills" className="section">
            <div className="container">
                <h2 className="section-title">Skills & Technologies</h2>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
                    {(mounted ? skills : DEFAULT_SKILLS).map((skill) => (
                        <span key={skill} style={{
                            background: 'var(--card-bg)',
                            border: '1px solid var(--card-border)',
                            padding: '0.6rem 1.2rem',
                            borderRadius: '9999px',
                            fontSize: '1rem',
                            color: 'var(--foreground)',
                            fontWeight: 500
                        }}>
                            {skill}
                        </span>
                    ))}
                </div>
            </div>
        </section>
    );
}
