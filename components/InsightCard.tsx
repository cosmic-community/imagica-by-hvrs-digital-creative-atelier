import { CreativeInsight } from '@/types'
import Link from 'next/link'
import { Calendar, ArrowRight } from 'lucide-react'

interface InsightCardProps {
  insight: CreativeInsight;
}

export default function InsightCard({ insight }: InsightCardProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'long', 
      day: 'numeric',
      year: 'numeric' 
    });
  };

  return (
    <Link 
      href={`/insights/${insight.slug}`}
      className="group block bg-secondary rounded-lg overflow-hidden card-hover h-full flex flex-col"
    >
      {insight.metadata?.feature_image && (
        <div className="aspect-video overflow-hidden">
          <img
            src={`${insight.metadata.feature_image.imgix_url}?w=800&h=450&fit=crop&auto=format,compress`}
            alt={insight.metadata?.headline || insight.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
        </div>
      )}
      
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex items-center gap-4 mb-3 text-xs text-text-secondary">
          {insight.metadata?.topic && (
            <span className="text-accent uppercase tracking-wide font-semibold">
              {insight.metadata.topic.value}
            </span>
          )}
          
          {insight.created_at && (
            <div className="flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              {formatDate(insight.created_at)}
            </div>
          )}
        </div>
        
        <h3 className="text-xl font-bold mb-3 group-hover:text-accent transition-colors line-clamp-2">
          {insight.metadata?.headline || insight.title}
        </h3>
        
        {insight.metadata?.excerpt && (
          <p className="text-text-secondary text-sm line-clamp-4 mb-4 flex-grow">
            {insight.metadata.excerpt}
          </p>
        )}
        
        {insight.metadata?.author && (
          <div className="text-xs text-text-secondary mb-4">
            By {insight.metadata.author}
          </div>
        )}
        
        <div className="flex items-center gap-2 text-accent text-sm font-semibold">
          Read More
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </Link>
  )
}