import { Service } from '@/types'
import Link from 'next/link'

interface ServicesOverviewProps {
  services: Service[];
}

export default function ServicesOverview({ services }: ServicesOverviewProps) {
  return (
    <section className="py-20">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 text-gradient">Our Services</h2>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto">
            From strategy to execution, we offer comprehensive creative services 
            designed to bring your imagination to life
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.slice(0, 4).map((service) => (
            <div 
              key={service.id}
              className="p-8 bg-secondary rounded-lg hover:shadow-xl transition-shadow duration-300"
            >
              <div className="flex items-start gap-4 mb-4">
                {service.metadata?.icon && (
                  <span className="text-4xl">{service.metadata.icon}</span>
                )}
                <div>
                  <h3 className="text-2xl font-bold mb-2">
                    {service.metadata?.service_name || service.title}
                  </h3>
                  {service.metadata?.category && (
                    <span className="text-sm text-accent">
                      {service.metadata.category.value}
                    </span>
                  )}
                </div>
              </div>
              
              {service.metadata?.philosophy && (
                <p className="text-text-secondary mb-4">
                  {service.metadata.philosophy}
                </p>
              )}

              {service.metadata?.deliverables && service.metadata.deliverables.length > 0 && (
                <div className="mt-6">
                  <h4 className="text-sm font-semibold text-accent mb-2">Key Deliverables:</h4>
                  <ul className="text-sm text-text-secondary space-y-1">
                    {service.metadata.deliverables.slice(0, 3).map((deliverable, index) => (
                      <li key={index}>• {deliverable}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/services"
            className="inline-block px-8 py-4 bg-accent text-primary font-semibold rounded-lg hover:bg-yellow-400 transition-colors duration-300"
          >
            Explore All Services
          </Link>
        </div>
      </div>
    </section>
  )
}