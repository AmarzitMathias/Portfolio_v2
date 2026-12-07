import { Link, useParams } from 'react-router'
import { getProjectById } from '../../../data'
import type { SkillCardKey } from '../components/SkillCard'
import { GitHubIcon } from '../components/icons'
import Classic404 from './404'
import { CARDS, getSkillCard } from '../skillCardCategories'

// Couleurs des pastilles, une par carte de compétences (mêmes couleurs que sur l'accueil).
// Classes écrites en entier : Tailwind ne génère que celles qu'il trouve telles quelles.
const CHIP_CLASSES: Record<SkillCardKey, string> = {
    Frontend: 'bg-frontend-soft text-frontend',
    Backend: 'bg-backend-soft text-backend',
    Tools: 'bg-tools-soft text-tools',
}

// Pastille d'une techno absente de skills.json (aucune carte trouvée)
const NEUTRAL_CHIP_CLASSES = 'border border-line bg-chip text-text'

// Légende : pastille ronde de couleur + libellé court
const DOT_CLASSES: Record<SkillCardKey, string> = {
    Frontend: 'bg-frontend',
    Backend: 'bg-backend',
    Tools: 'bg-tools',
}

const LEGEND_LABELS: Record<SkillCardKey, string> = {
    Frontend: 'Frontend',
    Backend: 'Backend',
    Tools: 'Outils',
}

// Liens externes : nouvel onglet + rel pour la sécurité
const externalLink = { target: '_blank', rel: 'noopener noreferrer' }

// Retourne les classes CSS à appliquer à la pastille d'une compétence donnée (ex. "Sequelize" → "Backend" → classes de la carte Backend)
function getChipClasses(skillName: string): string {
    // On cherche la carte correspondant à cette compétence
    const card = getSkillCard(skillName)
    if (!card) {
        return NEUTRAL_CHIP_CLASSES
    }
    return CHIP_CLASSES[card]
}

function Project() {
    const { id } = useParams<{ id: string }>()

    const project = getProjectById(id)
    if (!project) {
        return <Classic404 />
    }

    // On ne montre dans la légende que les cartes utilisées par ce projet (ex. si le projet n'utilise que des compétences Frontend et Backend, on ne montre pas la carte Outils)
    const legendCards = CARDS.filter((card) =>
        project.skills.some((skill) => getSkillCard(skill) === card)
    )

    return (
        <>
            <title>{project.title}</title>

            {/* Même conteneur que l'accueil. Sur téléphone tout s'empile (une colonne) ;
                à partir de lg, la description et la carte Technologies se placent côte à côte. */}
            <main className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6 md:py-12">
                {/* Retour vers la section Projets de l'accueil (défilement géré par ClassicLayout) */}
                <Link
                    to="/#projets"
                    className="self-start rounded-md text-sm font-semibold text-muted transition hover:text-text focus-visible:outline-2 focus-visible:outline-text"
                >
                    ← Retour aux projets
                </Link>

                <h1 className="text-3xl font-extrabold tracking-tight md:text-4xl">
                    {project.title}
                </h1>

                {/* Image au format 16:9, recadrée si besoin (object-cover) */}
                <img
                    src={project.image}
                    alt={`Capture d'écran du projet ${project.title}`}
                    className="aspect-video w-full rounded-2xl border border-line bg-chip object-cover"
                />

                <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-3">
                    {/* Description : 2 colonnes sur 3 sur grand écran */}
                    <section className="flex flex-col gap-3 lg:col-span-2">
                        <h2 className="text-xl font-bold">À propos du projet</h2>
                        <p className="leading-relaxed text-muted">{project.detailedDescription}</p>
                    </section>

                    {/* Carte Technologies + liens : 1 colonne sur 3 sur grand écran */}
                    <aside className="flex flex-col gap-4 rounded-2xl border border-line bg-card p-5">
                        <h2 className="font-bold">Technologies</h2>

                        <ul className="flex flex-wrap gap-2">
                            {project.skills.map((skill) => (
                                <li
                                    key={skill}
                                    className={`rounded-lg px-2.5 py-1 text-sm font-semibold ${getChipClasses(skill)}`}
                                >
                                    {skill}
                                </li>
                            ))}
                        </ul>

                        {/* Légende : seulement les couleurs utilisées par ce projet */}
                        <ul className="flex flex-wrap gap-4 text-xs text-muted">
                            {legendCards.map((card) => (
                                <li key={card} className="flex items-center gap-1.5">
                                    <span
                                        aria-hidden="true"
                                        className={`size-2.5 rounded-full ${DOT_CLASSES[card]}`}
                                    />
                                    {LEGEND_LABELS[card]}
                                </li>
                            ))}
                        </ul>

                        {/* Boutons : affichés seulement si le lien existe (null sinon) */}
                        {(project.links.website || project.links.github) && (
                            <div className="flex flex-col gap-2 border-t border-line pt-4">
                                {project.links.website && (
                                    <a
                                        href={project.links.website}
                                        {...externalLink}
                                        className="rounded-full bg-text px-4 py-2.5 text-center text-sm font-semibold text-page transition hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text"
                                    >
                                        Voir le site
                                    </a>
                                )}
                                {project.links.github && (
                                    <a
                                        href={project.links.github}
                                        {...externalLink}
                                        className="flex items-center justify-center gap-2 rounded-full border border-line bg-card px-4 py-2.5 text-sm font-semibold transition hover:border-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text"
                                    >
                                        <GitHubIcon className="size-4" />
                                        Voir sur GitHub
                                    </a>
                                )}
                            </div>
                        )}
                    </aside>
                </div>
            </main>
        </>
    )
}

export default Project
