import { useState } from 'react'
import { MoonIcon, SunIcon } from './icons'

function ThemeToggle() {
    // On lit l'état initial du thème dans le DOM (la classe `dark` est sur <html> si le thème sombre est actif)
    const [isDark, setIsDark] = useState(document.documentElement.classList.contains('dark'))

    function toggleTheme() {
        const nextIsDark = !isDark
        setIsDark(nextIsDark)
        document.documentElement.classList.toggle('dark', nextIsDark)
        localStorage.setItem('theme', nextIsDark ? 'dark' : 'light')
    }

    return (
        <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Passer en thème clair' : 'Passer en thème sombre'}
            className="grid size-9 place-items-center rounded-full border border-line bg-card transition hover:border-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text"
        >
            {/* On montre l'icône de la variante vers laquelle on va basculer */}
            {isDark ? <SunIcon className="size-4" /> : <MoonIcon className="size-4" />}
        </button>
    )
}

export default ThemeToggle
