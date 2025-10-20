import { Project } from '@/types'
import Link from 'next/link'

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link 
      href={`/projects/${project.slug}`}
      className="group block bg-secondary rounded-lg overflow-hidden card-hover"
    >
      {project.metadata?.hero_visual && (
        <div className="aspect-video overflow-hidden">
          <img
            src={`${project.metadata.hero_visual.imgix_url}?w=800&h=450&fit=crop&auto=format,compress`}
            alt={project.metadata?.project_title || project.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
        </div>
      )}
      
      <div className="p-6">
        <h3 className="text-2xl font-bold mb-2 group-hover:text-accent transition-colors">
          {project.metadata?.project_title || project.title}
        </h3>
        
        {project.metadata?.client && (
          <p className="text-text-secondary mb-3">{project.metadata.client}</p>
        )}
        
        {project.metadata?.tagline && (
          <p className="text-accent italic mb-4">{project.metadata.tagline}</p>
        )}
        
        {project.metadata?.challenge && (
          <p className="text-text-secondary text-sm line-clamp-3">
            {project.metadata.challenge}
          </p>
        )}
        
        <div className="mt-4 flex flex-wrap gap-2">
          {project.metadata?.project_type && (
            <span className="px-3 py-1 bg-primary rounded-full text-xs">
              {project.metadata.project_type.value}
            </span>
          )}
          
          {project.metadata?.featured && (
            <span className="px-3 py-1 bg-accent text-primary rounded-full text-xs font-semibold">
              Featured
            </span>
          )}
        </div>
      </div>
    </Link>
  )
}