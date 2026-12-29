import SkillsSection from '../components/SkillsSection'
import ProjectsSection from '../components/ProjectsSection'
import Hero from '../components/Hero'
function AccueilClassic() {
    return (
        <>
            <title>Accueil</title>
            <main className="mx-auto flex max-w-6xl flex-col gap-12 px-4 pb-16 sm:px-6">
                <Hero />
                <SkillsSection />
                <ProjectsSection />
            </main>
        </>
    )
}
export default AccueilClassic
