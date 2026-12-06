import { projects } from '../../../data'
import ProjectCard from './ProjectCard'
import SectionTitle from './SectionTitle'

const MAX_BADGES = 3

function ProjectsSection() {
    return (
        <section className="flex flex-col gap-8" id="projets">
            <SectionTitle>Projets</SectionTitle>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {projects.map((project) => {
                    const visibleSkills = project.skills.slice(0, MAX_BADGES)
                    const hiddenCount = Math.max(0, project.skills.length - MAX_BADGES)
                    return (
                        <ProjectCard
                            key={project.id}
                            project={project}
                            visibleSkills={visibleSkills}
                            hiddenCount={hiddenCount}
                        />
                    )
                })}
            </div>
        </section>
    )
}

export default ProjectsSection
