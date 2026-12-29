import { useEffect } from 'react'
import Navbar from './Navbar'
import Footer from './Footer'
import { Outlet, useLocation } from 'react-router'

function ClassicLayout() {
    const location = useLocation()
    // Permet de faire défiler la page jusqu'à l'élément ciblé par l'ancre (hash) dans l'URL.
    useEffect(() => {
        if (location.hash) {
            const element = document.getElementById(location.hash.slice(1))
            if (element) {
                element.scrollIntoView()
            }
        } else {
            window.scrollTo({ top: 0 })
        }
    }, [location])
    return (
        // Colonne sur toute la hauteur de l'écran : le contenu prend la place disponible,
        // donc le pied de page reste en bas même sur une page courte (ex. 404)
        <div className="flex min-h-dvh flex-col">
            <Navbar />
            <div className="flex-1">
                <Outlet />
            </div>
            <Footer />
        </div>
    )
}

export default ClassicLayout
