import { CreativeInsight } from '@/types'
import Link from 'next/link'

interface InsightsPreviewProps {
  insights: CreativeInsight[];
}

export default function InsightsPreview({ insights }: InsightsPreviewProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric' 
    });
  };

  return (
    <section className="py-20 bg-secondary">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 text-gradient">Creative Insights</h2>
          <p className="text-xl text-text-secondary">
            Thoughts on creativity, strategy, and the future of imagination
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {insights.map((insight) => (
            <Link
              key={insight.id}
              href={`/insights/${insight.slug}`}
              className="group bg-primary rounded-lg overflow-hidden card-hover"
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
              
              <div className="p-6">
                {insight.metadata?.topic && (
                  <span className="text-xs text-accent uppercase tracking-wide">
                    {insight.metadata.topic.value}
                  </span>
                )}
                
                <h3 className="text-xl font-bold mt-2 mb-3 group-hover:text-accent transition-colors">
                  {insight.metadata?.headline || insight.title}
                </h3>
                
                {insight.metadata?.excerpt && (
                  <p className="text-text-secondary text-sm line-clamp-3">
                    {insight.metadata.excerpt}
                  </p>
                )}
                
                <div className="mt-4 text-xs text-text-secondary">
                  {insight.created_at && formatDate(insight.created_at)}
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/insights"
            className="inline-block px-8 py-4 border border-accent text-accent font-semibold rounded-lg hover:bg-accent hover:text-primary transition-all duration-300"
          >
            Read All Insights
          </Link>
        </div>
      </div>
    </section>
  )
}