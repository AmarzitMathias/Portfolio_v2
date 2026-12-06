import Navbar from './Navbar'
import { Outlet } from 'react-router'

function ClassicLayout() {
    return (
        <>
            <Navbar />
            <Outlet />
        </>
    )
}

export default ClassicLayout
