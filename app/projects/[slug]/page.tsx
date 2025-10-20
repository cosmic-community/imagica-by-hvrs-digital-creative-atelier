// app/projects/[slug]/page.tsx
import { getProject, getProjects } from '@/lib/cosmic'
import { notFound } from 'next/navigation'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = await getProject(slug);
  
  if (!project) {
    return {
      title: 'Project Not Found - IMAGICA BY HVRS',
    };
  }

  return {
    title: `${project.metadata?.project_title || project.title} - IMAGICA BY HVRS`,
    description: project.metadata?.tagline || project.metadata?.challenge || '',
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = await getProject(slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="container-custom py-20">
      <Link 
        href="/projects" 
        className="inline-flex items-center gap-2 text-text-secondary hover:text-accent transition-colors mb-8"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Projects
      </Link>

      {/* Hero Section */}
      {project.metadata?.hero_visual && (
        <div className="relative w-full h-[60vh] mb-16 rounded-lg overflow-hidden">
          <img
            src={`${project.metadata.hero_visual.imgix_url}?w=2400&h=1200&fit=crop&auto=format,compress`}
            alt={project.metadata?.project_title || project.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/50 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-12">
            <h1 className="text-5xl font-bold mb-4">
              {project.metadata?.project_title || project.title}
            </h1>
            {project.metadata?.tagline && (
              <p className="text-2xl text-accent">{project.metadata.tagline}</p>
            )}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2">
          {/* Challenge */}
          {project.metadata?.challenge && (
            <section className="mb-12">
              <h2 className="text-3xl font-bold mb-6 text-gradient">The Challenge</h2>
              <p className="text-text-secondary text-lg leading-relaxed">
                {project.metadata.challenge}
              </p>
            </section>
          )}

          {/* Approach */}
          {project.metadata?.approach && (
            <section className="mb-12">
              <h2 className="text-3xl font-bold mb-6 text-gradient">Our Approach</h2>
              <ReactMarkdown 
                remarkPlugins={[remarkGfm]}
                className="prose-dark"
              >
                {project.metadata.approach}
              </ReactMarkdown>
            </section>
          )}

          {/* Outcome */}
          {project.metadata?.outcome && (
            <section className="mb-12">
              <h2 className="text-3xl font-bold mb-6 text-gradient">The Outcome</h2>
              <ReactMarkdown 
                remarkPlugins={[remarkGfm]}
                className="prose-dark"
              >
                {project.metadata.outcome}
              </ReactMarkdown>
            </section>
          )}

          {/* Gallery */}
          {project.metadata?.gallery && project.metadata.gallery.length > 0 && (
            <section className="mb-12">
              <h2 className="text-3xl font-bold mb-6 text-gradient">Gallery</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {project.metadata.gallery.map((image, index) => (
                  <img
                    key={index}
                    src={`${image.imgix_url}?w=800&h=600&fit=crop&auto=format,compress`}
                    alt={`Gallery image ${index + 1}`}
                    className="w-full rounded-lg"
                  />
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1">
          {/* Client */}
          {project.metadata?.client && (
            <div className="mb-8">
              <h3 className="text-xl font-semibold mb-2">Client</h3>
              <p className="text-text-secondary">{project.metadata.client}</p>
            </div>
          )}

          {/* Project Type */}
          {project.metadata?.project_type && (
            <div className="mb-8">
              <h3 className="text-xl font-semibold mb-2">Project Type</h3>
              <span className="inline-block px-4 py-2 bg-secondary rounded-full text-accent">
                {project.metadata.project_type.value}
              </span>
            </div>
          )}

          {/* Services Applied */}
          {project.metadata?.services_applied && project.metadata.services_applied.length > 0 && (
            <div className="mb-8">
              <h3 className="text-xl font-semibold mb-4">Services Applied</h3>
              <div className="space-y-4">
                {project.metadata.services_applied.map((service) => (
                  <div key={service.id} className="p-4 bg-secondary rounded-lg">
                    <div className="flex items-center gap-3 mb-2">
                      {service.metadata?.icon && (
                        <span className="text-2xl">{service.metadata.icon}</span>
                      )}
                      <h4 className="font-semibold">{service.metadata?.service_name || service.title}</h4>
                    </div>
                    {service.metadata?.category && (
                      <span className="text-sm text-text-secondary">
                        {service.metadata.category.value}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}