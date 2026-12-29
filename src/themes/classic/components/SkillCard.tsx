import type { Skill } from '../../../types/portfolio'
import { CARD_LABELS } from '../skillCardCategories'

type SkillCardKey = 'Frontend' | 'Backend' | 'Tools'

// Un sous-groupe = un libellé + ses compétences (ex. « Bases de données » : Sequelize, PostgreSQL)
interface SkillGroup {
    label: string
    skills: Skill[]
}

interface SkillCardProps {
    card: SkillCardKey
    title: string
    groups: SkillGroup[]
}

// Couleur du badge par carte. Les classes sont écrites en entier :
// Tailwind ne génère que les classes qu'il trouve telles quelles dans le code.
const BADGE_CLASSES: Record<SkillCardKey, string> = {
    Frontend: 'bg-frontend-soft text-frontend border-frontend/30',
    Backend: 'bg-backend-soft text-backend border-backend/30',
    Tools: 'bg-tools-soft text-tools border-tools/30',
}

// Couleur d'accent de la carte, transmise aux pastilles via la variable --accent (halo au survol)
const ACCENT_CLASSES: Record<SkillCardKey, string> = {
    Frontend: '[--accent:var(--color-frontend)]',
    Backend: '[--accent:var(--color-backend)]',
    Tools: '[--accent:var(--color-tools)]',
}

function SkillChip({ skill }: { skill: Skill }) {
    return (
        <li className="flex items-center gap-2 rounded-full border border-line bg-chip py-1.5 pr-3 pl-2 text-sm font-semibold transition duration-200 hover:-translate-y-0.5 hover:border-(--accent) hover:shadow-[0_0_0_4px_color-mix(in_srgb,var(--accent)_20%,transparent)] motion-reduce:transition-none motion-reduce:hover:translate-y-0">
            <img src={skill.icon} alt="" className="size-5 shrink-0 object-contain" />
            {skill.name}
        </li>
    )
}

function SkillCard({ card, title, groups }: SkillCardProps) {
    const showLabels = groups.length > 1

    return (
        <article
            className={`flex flex-col gap-4 rounded-2xl border border-line bg-card p-6 transition duration-300 hover:-translate-y-1 hover:border-(--accent) hover:shadow-[0_0_0_6px_color-mix(in_srgb,var(--accent)_12%,transparent),0_12px_24px_-12px_color-mix(in_srgb,var(--accent)_45%,transparent)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${ACCENT_CLASSES[card]}`}
        >
            <div className="flex items-center justify-between gap-3">
                <h3 className="text-xl font-extrabold">{title}</h3>
                <span
                    className={`shrink-0 rounded-full border px-4 py-1.5 text-sm font-bold ${BADGE_CLASSES[card]}`}
                >
                    {CARD_LABELS[card]}
                </span>
            </div>

            {groups.map((group) => (
                <div
                    key={group.label}
                    className="flex flex-col gap-2 border-dashed border-line not-first-of-type:border-t not-first-of-type:pt-4"
                >
                    {showLabels && (
                        <p className="text-xs font-medium tracking-widest text-muted uppercase">
                            {group.label}
                        </p>
                    )}
                    <ul className="flex flex-wrap gap-2.5">
                        {group.skills.map((skill) => (
                            <SkillChip key={skill.name} skill={skill} />
                        ))}
                    </ul>
                </div>
            ))}
        </article>
    )
}

export default SkillCard
export type { SkillCardKey, SkillGroup }
