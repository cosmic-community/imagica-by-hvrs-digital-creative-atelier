import { Service } from '@/types'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

interface ServiceCardProps {
  service: Service;
}

export default function ServiceCard({ service }: ServiceCardProps) {
  return (
    <div className="bg-primary rounded-lg p-8 hover:shadow-xl transition-shadow duration-300">
      <div className="flex items-start gap-4 mb-6">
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
        <div className="mb-6 p-4 bg-secondary rounded-lg border-l-4 border-accent">
          <p className="text-text-secondary italic">
            "{service.metadata.philosophy}"
          </p>
        </div>
      )}
      
      {service.metadata?.description && (
        <div className="mb-6 prose-dark text-sm">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {service.metadata.description}
          </ReactMarkdown>
        </div>
      )}
      
      {service.metadata?.deliverables && service.metadata.deliverables.length > 0 && (
        <div>
          <h4 className="text-lg font-semibold mb-3 text-accent">Key Deliverables</h4>
          <ul className="space-y-2">
            {service.metadata.deliverables.map((deliverable, index) => (
              <li key={index} className="flex items-start gap-2 text-text-secondary">
                <span className="text-accent mt-1">•</span>
                <span>{deliverable}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}