// Base Cosmic object interface
export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
}

// Project type
export interface Project extends CosmicObject {
  type: 'projects';
  metadata: {
    project_title?: string;
    client?: string;
    tagline?: string;
    challenge?: string;
    approach?: string;
    outcome?: string;
    hero_visual?: {
      url: string;
      imgix_url: string;
    };
    gallery?: Array<{
      url: string;
      imgix_url: string;
    }>;
    services_applied?: Service[];
    project_type?: {
      key: string;
      value: string;
    };
    featured?: boolean;
  };
}

// Service type
export interface Service extends CosmicObject {
  type: 'services';
  metadata: {
    service_name?: string;
    philosophy?: string;
    description?: string;
    deliverables?: string[];
    icon?: string;
    category?: {
      key: string;
      value: string;
    };
  };
}

// Creative Insight type
export interface CreativeInsight extends CosmicObject {
  type: 'creative-insights';
  metadata: {
    headline?: string;
    excerpt?: string;
    content?: string;
    author?: string;
    feature_image?: {
      url: string;
      imgix_url: string;
    };
    topic?: {
      key: string;
      value: string;
    };
  };
}

// Case Study type
export interface CaseStudy extends CosmicObject {
  type: 'case-studies';
  metadata: {
    title?: string;
    subtitle?: string;
    vision?: string;
    process?: string;
    impact?: string;
    testimonial?: string;
    cover_image?: {
      url: string;
      imgix_url: string;
    };
    related_project?: Project;
    metrics?: Record<string, any>;
  };
}

// API response types
export interface CosmicResponse<T> {
  objects: T[];
  total: number;
  limit?: number;
  skip?: number;
}

// Error helper for Cosmic SDK
export function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error;
}

// Type guards
export function isProject(obj: CosmicObject): obj is Project {
  return obj.type === 'projects';
}

export function isService(obj: CosmicObject): obj is Service {
  return obj.type === 'services';
}

export function isCreativeInsight(obj: CosmicObject): obj is CreativeInsight {
  return obj.type === 'creative-insights';
}

export function isCaseStudy(obj: CosmicObject): obj is CaseStudy {
  return obj.type === 'case-studies';
}