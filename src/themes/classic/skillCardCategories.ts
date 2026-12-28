import type { SkillCategory } from '../../types/portfolio'
import type { SkillCardKey } from './components/SkillCard'
import { skills } from '../../data'

// Définition des catégories de compétences par carte avec des sous-groupes.
// Chaque carte peut contenir plusieurs catégories (ex. la carte Backend contient Backend, Database, DevOps et Architecture).
export const SKILL_CARDS: Record<SkillCardKey, SkillCategory[]> = {
    Frontend: ['Frontend', 'Design'],
    Backend: ['Backend', 'Database', 'DevOps', 'Architecture'],
    Tools: ['Other', 'Tools'],
}

export const CARD_LABELS: Record<SkillCardKey, string> = {
    Frontend: 'Frontend',
    Backend: 'Backend',
    Tools: 'Outils',
}

// Pour l'accueil : ordre d'affichage des cartes dans la section Compétences
// Pour les détails d'un projet : permet de savoir les couleurs à utiliser pour les pastilles de compétences (voir SkillCard.tsx)
export const CARDS: SkillCardKey[] = ['Frontend', 'Backend', 'Tools']

// Retourne la carte correspondant à une compétence donnée (ex. "Sequelize" → "Backend").
function getSkillCard(skillName: string): SkillCardKey | undefined {
    // On cherche la compétence dans la liste des compétences
    const skill = skills.find((s) => s.name === skillName)
    if (!skill) {
        return undefined
    }
    // On cherche la carte qui contient la catégorie de cette compétence
    return CARDS.find((card) => SKILL_CARDS[card].includes(skill.category))
}

export { getSkillCard }
