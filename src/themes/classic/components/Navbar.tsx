import { Link } from 'react-router'
import { presentation } from '../../../data'
import { ChevronDownIcon, CloseIcon, MenuIcon } from './icons'
import ThemeToggle from './ThemeToggle'
import { useState } from 'react'

// Liens d'ancrage vers les sections de l'accueil (les id sont posés sur chaque <section>)
const NAV_LINKS = [
    { href: '#presentation', label: 'Présentation' },
    { href: '#competences', label: 'Compétences' },
    { href: '#projets', label: 'Projets' },
]

const initials = presentation.name
    .split(' ')
    .map((word) => word[0])
    .join('')

const linkClasses =
    'rounded-md px-3 py-2 text-sm font-semibold text-muted transition hover:text-text focus-visible:outline-2 focus-visible:outline-text'

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false)
    const [submenuOpen, setSubmenuOpen] = useState(false)

    // Permet d'ouvrir ou de fermer le menu mobile (au clic sur le bouton hamburger)
    function toggleMenu() {
        setMenuOpen(!menuOpen)
    }

    // Permet de fermer le menu mobile (au clic sur un lien)
    function closeMenu() {
        setMenuOpen(false)
    }

    // Même principe pour le sous-menu « Accueil » (grand écran) : on ouvre / ferme au clic sur le bouton, et on ferme si on clique sur un lien.
    function toggleSubmenu() {
        setSubmenuOpen(!submenuOpen)
    }
    function closeSubmenu() {
        setSubmenuOpen(false)
    }

    return (
        // sticky + top-0 : la barre reste collée en haut pendant le défilement.
        // Fond légèrement transparent + flou pour laisser deviner le contenu qui passe dessous.
        <header className="sticky top-0 z-50 border-b border-line bg-page/85 backdrop-blur">
            <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
                <a
                    href="#presentation"
                    className="text-xl font-extrabold tracking-tight focus-visible:outline-2 focus-visible:outline-text"
                    aria-label="Retour en haut de la page"
                >
                    {initials}
                </a>

                {/* Grand écran : « Accueil » ouvre un sous-menu avec les sections de la page.
                    relative : le sous-menu (absolute) se positionne par rapport à ce bloc. */}
                <div className="relative hidden md:block">
                    <button
                        type="button"
                        onClick={toggleSubmenu}
                        aria-expanded={submenuOpen}
                        aria-controls="sous-menu-accueil"
                        className={`flex items-center gap-1 ${linkClasses}`}
                    >
                        Accueil
                        {/* La flèche se retourne quand le sous-menu est ouvert */}
                        <ChevronDownIcon
                            className={`size-4 transition motion-reduce:transition-none ${submenuOpen ? 'rotate-180' : ''}`}
                        />
                    </button>

                    {submenuOpen && (
                        <ul
                            id="sous-menu-accueil"
                            className="absolute top-full left-0 mt-2 flex min-w-48 flex-col gap-1 rounded-lg border border-line bg-card p-2 shadow-lg"
                        >
                            {NAV_LINKS.map((link) => (
                                <li key={link.href}>
                                    {/* Un clic sur une section referme le sous-menu */}
                                    <a
                                        href={link.href}
                                        onClick={closeSubmenu}
                                        className={`block ${linkClasses}`}
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>

                <div className="flex items-center gap-2">
                    <Link
                        to="/persona"
                        className="rounded-full bg-text px-4 py-2 text-sm font-semibold text-page transition hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text"
                    >
                        Mode Persona
                    </Link>
                    <ThemeToggle />

                    {/* Téléphone : bouton hamburger qui ouvre / ferme le menu */}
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
                    <p className="px-3 py-2 text-xs font-semibold tracking-wide text-muted uppercase">
                        Accueil
                    </p>
                    <ul className="flex flex-col gap-1 pl-3">
                        {NAV_LINKS.map((link) => (
                            <li key={link.href}>
                                {/* Un clic sur un lien referme le menu */}
                                <a
                                    href={link.href}
                                    onClick={closeMenu}
                                    className={`block ${linkClasses}`}
                                >
                                    {link.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </header>
    )
}

export default Navbar
