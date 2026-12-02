import type { ReactNode } from 'react'

// Titre de section centré, encadré par deux barres qui remplissent le reste de la ligne :
// ──────────── Compétences ────────────
// Les barres sont des pseudo-éléments (before: / after:) qui prennent chacun la place restante (flex-1).
function SectionTitle({ children }: { children: ReactNode }) {
    return (
        <h2 className="flex items-center gap-4 text-center text-3xl font-extrabold before:h-px before:flex-1 before:bg-line after:h-px after:flex-1 after:bg-line md:gap-6">
            {children}
        </h2>
    )
}

export default SectionTitle
