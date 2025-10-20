import Hero from '@/components/Hero'
import FeaturedProjects from '@/components/FeaturedProjects'
import ServicesOverview from '@/components/ServicesOverview'
import InsightsPreview from '@/components/InsightsPreview'
import { getFeaturedProjects, getServices, getCreativeInsights } from '@/lib/cosmic'

export default async function HomePage() {
  const [featuredProjects, services, insights] = await Promise.all([
    getFeaturedProjects(),
    getServices(),
    getCreativeInsights()
  ]);

  // Get only the first 3 insights for preview
  const recentInsights = insights.slice(0, 3);

  return (
    <div className="animate-fade-in">
      <Hero />
      
      {featuredProjects.length > 0 && (
        <FeaturedProjects projects={featuredProjects} />
      )}
      
      {services.length > 0 && (
        <ServicesOverview services={services} />
      )}
      
      {recentInsights.length > 0 && (
        <InsightsPreview insights={recentInsights} />
      )}
    </div>
  )
}