import { presentation } from '../../../data'
import { GitHubIcon, LinkedInIcon } from './icons'

// Liens externes : nouvel onglet + rel pour la sécurité
const externalLink = { target: '_blank', rel: 'noopener noreferrer' }

function Hero() {
    return (
        <section
            id="presentation"
            className="flex flex-col items-center justify-center gap-8 py-8 md:flex-row md:gap-12 md:py-12"
        >
            {/* Avatar (cercle), à gauche sur grand écran, au-dessus sur mobile.
                160 px sur tous les écrans : c'est la taille réelle de l'image (pas d'agrandissement flou).
                alt vide : le nom est écrit juste à côté, dans le titre. */}
            <img
                src={presentation.avatar}
                alt=""
                width={160}
                height={160}
                className="size-40 shrink-0 rounded-full border border-line bg-chip object-cover"
            />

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
