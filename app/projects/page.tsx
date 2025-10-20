import { getProjects } from '@/lib/cosmic'
import ProjectCard from '@/components/ProjectCard'

export const metadata = {
  title: 'Projects - IMAGICA BY HVRS',
  description: 'Explore our portfolio of transformative creative projects and brand experiences.',
}

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <div className="container-custom py-20">
      <div className="mb-16 animate-fade-in">
        <h1 className="text-5xl font-bold mb-6 text-gradient">Our Work</h1>
        <p className="text-xl text-text-secondary max-w-3xl">
          Each project is a journey from imagination to reality. Explore how we've transformed 
          visions into powerful brand experiences.
        </p>
      </div>

      {projects.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-text-secondary text-lg">No projects available at the moment.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </div>
  )
}