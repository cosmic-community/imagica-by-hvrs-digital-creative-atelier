import { getCreativeInsights } from '@/lib/cosmic'
import InsightCard from '@/components/InsightCard'

export const metadata = {
  title: 'Creative Insights - IMAGICA BY HVRS',
  description: 'Explore our thoughts on creativity, strategy, and the future of brand storytelling.',
}

export default async function InsightsPage() {
  const insights = await getCreativeInsights();

  // Get unique topics
  const topics = Array.from(new Set(insights
    .filter(insight => insight.metadata?.topic?.value)
    .map(insight => insight.metadata.topic!.value)
  ));

  return (
    <div className="container-custom py-20">
      <div className="mb-16 animate-fade-in">
        <h1 className="text-5xl font-bold mb-6 text-gradient">Creative Insights</h1>
        <p className="text-xl text-text-secondary max-w-3xl">
          Deep dives into the philosophy and practice of transformative creativity. 
          Explore our thoughts on building worlds, architecting narratives, and the future of imagination.
        </p>
      </div>

      {/* Topics Filter */}
      {topics.length > 0 && (
        <div className="mb-12">
          <div className="flex flex-wrap gap-4">
            {topics.map((topic) => (
              <span 
                key={topic}
                className="px-4 py-2 bg-secondary rounded-full text-text-secondary hover:text-accent transition-colors"
              >
                {topic}
              </span>
            ))}
          </div>
        </div>
      )}

      {insights.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-text-secondary text-lg">No insights available at the moment.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {insights.map((insight) => (
            <InsightCard key={insight.id} insight={insight} />
          ))}
        </div>
      )}
    </div>
  )
}