import { Project } from '@/types'
import Link from 'next/link'

interface FeaturedProjectsProps {
  projects: Project[];
}

export default function FeaturedProjects({ projects }: FeaturedProjectsProps) {
  return (
    <section className="py-20 bg-secondary">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 text-gradient">Featured Projects</h2>
          <p className="text-xl text-text-secondary">
            Transformative journeys from vision to reality
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project) => (
            <Link 
              key={project.id}
              href={`/projects/${project.slug}`}
              className="group relative overflow-hidden rounded-lg bg-primary card-hover"
            >
              {project.metadata?.hero_visual && (
                <div className="aspect-video overflow-hidden">
                  <img
                    src={`${project.metadata.hero_visual.imgix_url}?w=1200&h=675&fit=crop&auto=format,compress`}
                    alt={project.metadata?.project_title || project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
              )}
              
              <div className="p-8">
                <h3 className="text-2xl font-bold mb-2">
                  {project.metadata?.project_title || project.title}
                </h3>
                
                {project.metadata?.client && (
                  <p className="text-text-secondary mb-2">{project.metadata.client}</p>
                )}
                
                {project.metadata?.tagline && (
                  <p className="text-accent italic">{project.metadata.tagline}</p>
                )}
                
                {project.metadata?.project_type && (
                  <span className="inline-block mt-4 px-4 py-2 bg-secondary rounded-full text-sm">
                    {project.metadata.project_type.value}
                  </span>
                )}
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/projects"
            className="inline-block px-8 py-4 border border-accent text-accent font-semibold rounded-lg hover:bg-accent hover:text-primary transition-all duration-300"
          >
            View All Projects
          </Link>
        </div>
      </div>
    </section>
  )
}