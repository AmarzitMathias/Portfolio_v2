import type { SkillCategory } from '../../types/portfolio'
import type { SkillCardKey } from './components/SkillCard'

// Définition des catégories de compétences par carte avec des sous-groupes.
// Chaque carte peut contenir plusieurs catégories (ex. la carte Backend contient Backend, Database, DevOps et Architecture).
export const SKILL_CARDS: Record<SkillCardKey, SkillCategory[]> = {
    Frontend: ['Frontend', 'Design'],
    Backend: ['Backend', 'Database', 'DevOps', 'Architecture'],
    Tools: ['Other', 'Tools'],
}

// Pour l'accueil : ordre d'affichage des cartes dans la section Compétences
//Pour les détails d'un projet : permet de savoir les couleurs à utiliser pour les pastilles de compétences (voir SkillCard.tsx)
export const CARDS: SkillCardKey[] = ['Frontend', 'Backend', 'Tools']
