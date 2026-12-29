import { presentation } from '../../../data'
import { GitHubIcon } from './icons'

const currentYear = new Date().getFullYear()
function Footer() {
    return (
        <footer className="border-t border-line">
            <div className="mx-auto flex max-w-6xl flex-col items-center gap-1 px-4 py-6 text-center text-sm text-muted sm:px-6">
                <p className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
                    Code source disponible sur GitHub ·
                    <a
                        href={presentation.links.source}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-1.5 rounded-md font-semibold text-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text"
                    >
                        <GitHubIcon className="size-4" />
                        <span className="underline decoration-muted underline-offset-4 transition group-hover:decoration-text">
                            Voir le code <span aria-hidden="true">→</span>
                        </span>
                    </a>
                </p>
                <p>
                    © {currentYear} {presentation.name}
                </p>
            </div>
        </footer>
    )
}

export default Footer
