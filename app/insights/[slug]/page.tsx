// app/insights/[slug]/page.tsx
import { getCreativeInsight, getCreativeInsights } from '@/lib/cosmic'
import { notFound } from 'next/navigation'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { ArrowLeft, Calendar, User, Tag } from 'lucide-react'
import Link from 'next/link'

export async function generateStaticParams() {
  const insights = await getCreativeInsights();
  return insights.map((insight) => ({
    slug: insight.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const insight = await getCreativeInsight(slug);
  
  if (!insight) {
    return {
      title: 'Insight Not Found - IMAGICA BY HVRS',
    };
  }

  return {
    title: `${insight.metadata?.headline || insight.title} - IMAGICA BY HVRS`,
    description: insight.metadata?.excerpt || '',
  };
}

export default async function InsightPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const insight = await getCreativeInsight(slug);

  if (!insight) {
    notFound();
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  return (
    <div className="container-custom py-20">
      <Link 
        href="/insights" 
        className="inline-flex items-center gap-2 text-text-secondary hover:text-accent transition-colors mb-8"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Insights
      </Link>

      {/* Hero Section */}
      {insight.metadata?.feature_image && (
        <div className="relative w-full h-[50vh] mb-12 rounded-lg overflow-hidden">
          <img
            src={`${insight.metadata.feature_image.imgix_url}?w=2400&h=1000&fit=crop&auto=format,compress`}
            alt={insight.metadata?.headline || insight.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/50 to-transparent" />
        </div>
      )}

      <article className="max-w-4xl mx-auto">
        {/* Header */}
        <header className="mb-12">
          <h1 className="text-5xl font-bold mb-6">
            {insight.metadata?.headline || insight.title}
          </h1>
          
          {insight.metadata?.excerpt && (
            <p className="text-xl text-text-secondary mb-6 leading-relaxed">
              {insight.metadata.excerpt}
            </p>
          )}

          <div className="flex flex-wrap gap-6 text-sm text-text-secondary">
            {insight.created_at && (
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                {formatDate(insight.created_at)}
              </div>
            )}
            
            {insight.metadata?.author && (
              <div className="flex items-center gap-2">
                <User className="w-4 h-4" />
                {insight.metadata.author}
              </div>
            )}
            
            {insight.metadata?.topic && (
              <div className="flex items-center gap-2">
                <Tag className="w-4 h-4" />
                <span className="text-accent">{insight.metadata.topic.value}</span>
              </div>
            )}
          </div>
        </header>

        {/* Content */}
        {insight.metadata?.content && (
          <div className="prose-dark">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {insight.metadata.content}
            </ReactMarkdown>
          </div>
        )}
      </article>
    </div>
  )
}