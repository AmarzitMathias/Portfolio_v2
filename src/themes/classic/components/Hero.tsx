import { presentation } from '../../../data'
import { GitHubIcon, LinkedInIcon } from './icons'

// Initiales affichées dans le cercle en attendant l'avatar (« Amarzit Mathias » → « AM »)
const initials = presentation.name
    .split(' ')
    .map((word) => word[0])
    .join('')

// Liens externes : nouvel onglet + rel pour la sécurité
const externalLink = { target: '_blank', rel: 'noopener noreferrer' }

function Hero() {
    return (
        <section
            id="presentation"
            className="flex flex-col items-center justify-center gap-8 py-8 md:flex-row md:gap-12 md:py-12"
        >
            {/* Placeholder de l'avatar (cercle), à gauche sur grand écran, au-dessus sur mobile.
                À remplacer par <img className="… rounded-full object-cover" /> quand le dessin
                sera ajouté (champ `avatar` dans presentation.json). */}
            <div
                aria-hidden="true"
                className="grid size-40 shrink-0 place-items-center rounded-full border border-line bg-chip text-4xl font-extrabold text-muted md:size-56 md:text-5xl"
            >
                {initials}
            </div>

            <div className="flex max-w-2xl flex-col gap-4 text-center md:text-left">
                <div className="flex flex-col gap-1">
                    <h1 className="text-4xl font-extrabold md:text-5xl">{presentation.name}</h1>
                    <p className="text-lg font-semibold md:text-xl">{presentation.title}</p>
                    <p className="text-sm text-muted">{presentation.needJob}</p>
                </div>

                <p className="text-muted">{presentation.description}</p>

                <div className="flex flex-wrap justify-center gap-3 md:justify-start">
                    {/* Action principale : le CV, en bouton plein */}
                    <a
                        href={presentation.links.cv}
                        {...externalLink}
                        className="rounded-full bg-text px-5 py-2.5 text-sm font-semibold text-page transition hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text"
                    >
                        Voir mon CV
                    </a>
                    <a
                        href={presentation.links.github}
                        {...externalLink}
                        className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-5 py-2.5 text-sm font-semibold transition hover:border-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text"
                    >
                        <GitHubIcon className="size-4" />
                        GitHub
                    </a>
                    <a
                        href={presentation.links.linkedin}
                        {...externalLink}
                        className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-5 py-2.5 text-sm font-semibold transition hover:border-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text"
                    >
                        <LinkedInIcon className="size-4" />
                        LinkedIn
                    </a>
                </div>
            </div>
        </section>
    )
}

export default Hero
