import { Link } from 'react-router'
import { presentation } from '../../../data'
import { CloseIcon, MenuIcon } from './icons'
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

    // Permet d'ouvrir ou de fermer le menu mobile (au clic sur le bouton hamburger)
    function toggleMenu() {
        setMenuOpen(!menuOpen)
    }

    // Permet de fermer le menu mobile (au clic sur un lien)
    function closeMenu() {
        setMenuOpen(false)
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

                {/* Grand écran : liens visibles */}
                <ul className="hidden items-center gap-1 md:flex">
                    {NAV_LINKS.map((link) => (
                        <li key={link.href}>
                            <a href={link.href} className={linkClasses}>
                                {link.label}
                            </a>
                        </li>
                    ))}
                </ul>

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

            {/* Menu mobile : affiché seulement s'il est ouvert, et jamais sur grand écran */}
            {menuOpen && (
                <ul
                    id="menu-mobile"
                    className="flex flex-col gap-1 border-t border-line px-4 py-3 md:hidden"
                >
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
            )}
        </header>
    )
}

export default Navbar
