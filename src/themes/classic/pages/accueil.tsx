import { Link } from 'react-router'
import { presentation, projects } from '../../../data'
import SkillsSection from '../components/SkillsSection'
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
                <h3>Skills</h3>
                <SkillsSection />
                <h3>Projects</h3>
                <ul>
                    {projects.map((project) => (
                        <li key={project.id}>
                            <h4>{project.title}</h4>
                            <Link to={`/project/${project.id}`}>Voir détails du projet</Link>
                        </li>
                    ))}
                </ul>
            </div>
        </>
    )
}
export default AccueilClassic
