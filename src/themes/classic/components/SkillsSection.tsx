import type { SkillCategory } from '../../../types/portfolio'
import type { SkillCardKey, SkillGroup } from './SkillCard'

import { skills } from '../../../data'
import SkillCard from './SkillCard'
import SectionTitle from './SectionTitle'

const SKILL_CARDS: Record<SkillCardKey, SkillCategory[]> = {
    Frontend: ['Frontend', 'Design'],
    Backend: ['Backend', 'Database', 'DevOps', 'Architecture'],
    Tools: ['Other', 'Tools'],
}
const CARD_TITLES: Record<SkillCardKey, string> = {
    Frontend: 'Frontend',
    Backend: 'Backend & base de données',
    Tools: 'Outils / autres',
}

const GROUP_LABELS: Record<SkillCategory, string> = {
    Frontend: 'Frontend',
    Backend: 'Serveur',
    Database: 'Bases de données',
    DevOps: 'DevOps',
    Design: 'Design',
    Other: 'Autres',
    Tools: 'Outils',
    Architecture: 'Architecture',
}

function getCardGroups(card: SkillCardKey): SkillGroup[] {
    const categories = SKILL_CARDS[card]
    return categories
        .map((category) => ({
            label: GROUP_LABELS[category],
            skills: skills.filter((skill) => skill.category === category),
        }))
        .filter((group) => group.skills.length > 0) // Exclude empty groups
}

const CARDS: SkillCardKey[] = ['Frontend', 'Backend', 'Tools']

function SkillsSection() {
    return (
        <section className="flex flex-col gap-8" id="competences">
            <SectionTitle>Compétences</SectionTitle>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {CARDS.map((card) => (
                    <SkillCard
                        key={card}
                        card={card}
                        title={CARD_TITLES[card]}
                        groups={getCardGroups(card)}
                    />
                ))}
            </div>
        </section>
    )
}

export default SkillsSection
