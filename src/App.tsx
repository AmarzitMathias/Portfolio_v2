import { Route, Routes } from 'react-router'
import AccueilClassic from './themes/classic/pages/accueil'
import Project from './themes/classic/pages/project'
import Classic404 from './themes/classic/pages/404'
import AccueilPersona from './themes/persona/pages/accueil'
import Persona404 from './themes/persona/pages/404'
import ClassicLayout from './themes/classic/components/ClassicLayout'

function App() {
    return (
        <Routes>
            <Route element={<ClassicLayout />}>
                <Route path="/" element={<AccueilClassic />} />
                <Route path="/project/:id" element={<Project />} />
                <Route path="*" element={<Classic404 />} />
            </Route>
            <Route path="/persona" element={<AccueilPersona />} />
            <Route path="/persona/*" element={<Persona404 />} />
        </Routes>
    )
}

export default App
