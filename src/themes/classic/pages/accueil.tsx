import { presentation } from '../../../data'
import SkillsSection from '../components/SkillsSection'
import ProjectsSection from '../components/ProjectsSection'
function AccueilClassic() {
    return (
        <>
            <title>Accueil</title>
            <div>
                <h1>{presentation.name}</h1>
                <h2>{presentation.title}</h2>
                <p>{presentation.description}</p>
                <div>
                    <a href={presentation.links.github}>GitHub</a>
                    <a href={presentation.links.linkedin}>LinkedIn</a>
                    <a href={presentation.links.cv}>CV</a>
                </div>

                <SkillsSection />

                <ProjectsSection />
            </div>
        </>
    )
}
export default AccueilClassic
