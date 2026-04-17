'use client'

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { SKILLS } from "../SKILLS";
// Use 'import type' to avoid name collision with the 'Skill' component
import type { Skill } from "../SKILLS";

export default function SkillDetailPage() {
    const params = useParams<{ ids: string }>();
    const [skill, setSkill] = useState<Skill | null>(null);

    useEffect(() => {
        const foundSkill = SKILLS.find((s) => s.id === params.ids);
        if (foundSkill) {
            setSkill(foundSkill);
        }
    }, [params.ids]);

    console.log("Skills detail page. Skill found:", skill);

    if (!skill) {
        return (
            <div className="p-8">
                <p className="text-gray-500">Skill not found</p>
                <a href="/skills" className="text-blue-500 underline">Back to skills</a>
            </div>
        );
    }

    return (
        <article className="p-8 max-w-2xl mx-auto">
            <h1 className="text-3xl font-bold mb-4">{skill.name}</h1>
            <div className="badge badge-primary mb-4">{skill.category}</div>
            <p className="text-lg mb-2">{skill.description}</p>
            <p className="text-sm text-gray-400 italic">Level: {skill.level}</p>
            
            <div className="mt-8">
                <a href="/skills" className="btn btn-outline btn-sm">← Back to Library</a>
            </div>
        </article>
    );
}