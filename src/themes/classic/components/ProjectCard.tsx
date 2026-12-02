import { Link } from 'react-router'
import type { Project } from '../../../types/portfolio'

interface ProjectCardProps {
    project: Project
    visibleSkills: string[] // compétences affichées en badges (ex. les 3 premières)
    hiddenCount: number // nombre de compétences non affichées → badge « +N » (0 = pas de badge)
}

function ProjectCard({ project, visibleSkills, hiddenCount }: ProjectCardProps) {
    return (
        // Toute la card est un lien vers la page du projet.
        // `group` permet aux éléments intérieurs de réagir au survol de la card (group-hover:…).
        <Link
            to={`/project/${project.id}`}
            className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-card transition duration-300 hover:-translate-y-1 hover:border-muted hover:shadow-[0_12px_24px_-12px_rgb(0_0_0_/_0.35)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-text motion-reduce:transition-none motion-reduce:hover:translate-y-0"
        >
            <div className="relative aspect-video overflow-hidden bg-chip">
                <img
                    src={project.image}
                    alt=""
                    className="size-full object-cover transition duration-500 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
                {/* Indice visuel uniquement (ce n'est PAS un bouton : on est déjà dans un lien).
                    Visible au survol, au clavier (Tab), et toujours sur écran tactile. */}
                <span
                    aria-hidden="true"
                    className="absolute right-3 bottom-3 rounded-full bg-text px-3 py-1.5 text-sm font-semibold text-page opacity-0 transition duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none pointer-coarse:opacity-100"
                >
                    Voir les détails →
                </span>
            </div>

            <div className="flex flex-1 flex-col gap-3 p-5">
                <h3 className="text-lg font-extrabold">{project.title}</h3>
                {/* Résumé limité à 3 lignes pour que toutes les cards aient la même hauteur */}
                <p className="line-clamp-3 text-sm text-muted">{project.description}</p>

                <ul className="mt-auto flex flex-wrap gap-2 pt-1">
                    {visibleSkills.map((skill) => (
                        <li
                            key={skill}
                            className="rounded-full border border-line bg-chip px-2.5 py-1 text-xs font-semibold"
                        >
                            {skill}
                        </li>
                    ))}
                    {hiddenCount > 0 && (
                        <li className="rounded-full px-1 py-1 text-xs font-semibold text-muted">
                            +{hiddenCount}
                        </li>
                    )}
                </ul>
            </div>
        </Link>
    )
}

export default ProjectCard
