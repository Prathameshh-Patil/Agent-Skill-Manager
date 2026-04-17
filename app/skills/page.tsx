import { SKILLS } from "./SKILLS";
import Link from "next/link";

export default function Skills() {
    console.log('skill page', SKILLS)
    const skills = SKILLS
    return <section>
        <h1>Skills</h1>
        <ul>
            {skills.map((skill) => (
                <li key={skill.id}>
                    <Link href={`/skills/${skill.id}`}>{skill.name}</Link>
                </li>
            ))}
        </ul>
    </section>
}