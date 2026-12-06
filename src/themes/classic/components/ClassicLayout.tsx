import { useEffect } from 'react'
import Navbar from './Navbar'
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
            // Si pas d'ancre, on remonte en haut de la page
            window.scrollTo({ top: 0 })
        }
    }, [location])
    return (
        <>
            <Navbar />
            <Outlet />
        </>
    )
}

export default ClassicLayout
