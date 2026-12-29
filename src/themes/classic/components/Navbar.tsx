import { Link } from 'react-router'
import { presentation } from '../../../data'
import { ChevronDownIcon, CloseIcon, MenuIcon } from './icons'
import ThemeToggle from './ThemeToggle'
import { useState } from 'react'

// Liens vers les sections de l'accueil (les id sont posés sur chaque <section>).
// « / » devant l'ancre : depuis une page projet, le lien ramène d'abord sur l'accueil.
const NAV_LINKS = [
    { to: '/#presentation', label: 'Présentation' },
    { to: '/#competences', label: 'Compétences' },
    { to: '/#projets', label: 'Projets' },
]

const initials = presentation.name
    .split(' ')
    .map((word) => word[0])
    .join('')

const linkClasses =
    'rounded-md px-3 py-2 text-sm font-semibold text-muted transition hover:text-text focus-visible:outline-2 focus-visible:outline-text'

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false)
    const [submenuClosed, setSubmenuClosed] = useState(false)

    function toggleMenu() {
        setMenuOpen(!menuOpen)
    }

    function closeMenu() {
        setMenuOpen(false)
    }

    function closeSubmenu(event: React.MouseEvent<HTMLAnchorElement>) {
        setSubmenuClosed(true)
        event.currentTarget.blur() // retire le focus du lien, sinon le sous-menu reste ouvert après clic de souris
    }

    function reopenSubmenu() {
        setSubmenuClosed(false)
    }

    return (
        <header className="sticky top-0 z-50 border-b border-line bg-page/85 backdrop-blur">
            <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
                <Link
                    to="/#presentation"
                    className="text-xl font-extrabold tracking-tight focus-visible:outline-2 focus-visible:outline-text"
                    aria-label="Retour en haut de la page"
                >
                    {initials}
                </Link>

                {/* Sous-menu ouvert en CSS (group-hover / group-focus-within) ; l'état React sert seulement à le refermer après un clic */}
                {/* onMouseLeave / onFocus : le sous-menu fermé par un clic redevient disponible
                    quand la souris quitte la zone, ou quand on y revient au clavier */}
                <div
                    className="group relative hidden md:block"
                    onMouseLeave={reopenSubmenu}
                    onFocus={reopenSubmenu}
                >
                    <Link
                        to="/"
                        onClick={closeSubmenu}
                        className={`flex items-center gap-1 ${linkClasses}`}
                    >
                        Accueil
                        <ChevronDownIcon className="size-4 transition group-focus-within:rotate-180 group-hover:rotate-180 motion-reduce:transition-none" />
                    </Link>

                    {/* pt-2 (et non mt-2) : l'espace entre « Accueil » et la carte fait partie de
                        la zone survolée, donc le menu ne se ferme pas quand la souris descend */}
                    {/* hidden! (« ! » = prioritaire) : après un clic sur une section, on force la
                        fermeture, même si la souris est encore dessus */}
                    <div
                        className={`absolute top-full left-0 hidden pt-2 group-focus-within:block group-hover:block ${submenuClosed ? 'hidden!' : ''}`}
                    >
                        <ul className="flex min-w-48 flex-col gap-1 rounded-lg border border-line bg-card p-2 shadow-lg">
                            {NAV_LINKS.map((link) => (
                                <li key={link.to}>
                                    <Link
                                        to={link.to}
                                        onClick={closeSubmenu}
                                        className={`block ${linkClasses}`}
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="flex items-center gap-2">
                    {/*
                    <Link
                        to="/persona"
                        className="rounded-full bg-text px-4 py-2 text-sm font-semibold text-page transition hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text"
                    >
                        Mode Persona
                    </Link>
                    */}
                    <ThemeToggle />

                    <button
                        type="button"
                        onClick={toggleMenu}
                        aria-expanded={menuOpen}
                        aria-controls="menu-mobile"
                        aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
                        className="grid size-9 place-items-center rounded-full border border-line bg-card md:hidden"
                    >
                        {menuOpen ? (
                            <CloseIcon className="size-4" />
                        ) : (
                            <MenuIcon className="size-4" />
                        )}
                    </button>
                </div>
            </nav>

            {/* Menu mobile : affiché seulement s'il est ouvert, et jamais sur grand écran.
                absolute + top-full : il se pose juste sous la barre, par-dessus la page,
                au lieu d'agrandir la barre (ce qui poussait le contenu vers le bas). */}
            {menuOpen && (
                <div
                    id="menu-mobile"
                    className="absolute inset-x-0 top-full border-b border-line bg-page px-4 py-3 shadow-lg md:hidden"
                >
                    <Link to="/" onClick={closeMenu} className={`block ${linkClasses}`}>
                        Accueil
                    </Link>
                    <ul className="flex flex-col gap-1 pl-3">
                        {NAV_LINKS.map((link) => (
                            <li key={link.to}>
                                <Link
                                    to={link.to}
                                    onClick={closeMenu}
                                    className={`block ${linkClasses}`}
                                >
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </header>
    )
}

export default Navbar
