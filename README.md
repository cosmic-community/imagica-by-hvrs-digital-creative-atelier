# IMAGICA BY HVRS - Digital Creative Atelier

![App Preview](https://imgix.cosmicjs.com/61dbc540-ada4-11f0-9136-0d133deb8c87-photo-1542744173-8e7e53415bb0-1760965402063.jpg?w=1200&h=300&fit=crop&auto=format,compress)

A sophisticated digital presence for IMAGICA BY HVRS - a creative catalyst and strategic partner that transforms abstract ideas into powerful realities. This Next.js application showcases the agency's portfolio, services, and creative philosophy through an immersive, world-building approach to web design.

## ✨ Features

- **Dynamic Portfolio Showcase** - Interactive project galleries with detailed case studies
- **Service Architecture** - Comprehensive service presentations with philosophical foundations
- **Creative Insights** - Thought leadership content with topic categorization
- **Immersive Design** - Dark theme with dramatic imagery and smooth animations
- **Responsive Experience** - Optimized for all devices and screen sizes
- **Performance Optimized** - Fast loading with imgix image optimization
- **Rich Content Display** - Markdown support with beautiful typography
- **Interactive Elements** - Hover effects, transitions, and engaging UI components

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=68f6163690633b10bf459f34&clone_repository=68f6186e90633b10bf459f48)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "IMAGICA BY HVRS is not just a website; it is a digital atelier for the modern creator. Our core function is to act as a Creative Catalyst and Strategic Partner, transforming the abstract seeds of imagination into tangible, powerful, and effective realities.

We understand that every great brand, story, or campaign begins with a spark—an idea. IMAGICA BY HVRS is the engine that fuels that spark, providing the strategic oxygen and creative craftsmanship to make it blaze brightly for the world to see.

Our Core Functions:
1. The Alchemy of Ideas: From Vision to Strategy
We specialize in deconstructing complex or nascent ideas and rebuilding them with a robust strategic foundation. Our function is to ask "Why?" and "For whom?" before we ever design "What." We provide the blueprint that ensures your creative vision is not only beautiful but also purposeful and commercially sound.

2. Architectural Storytelling and World-Building
In a crowded digital landscape, a simple message is not enough. IMAGICA BY HVRS architects entire worlds around your brand. We build compelling narratives, define brand universes, and create immersive storylines that captivate audiences, foster deep emotional connections, and turn customers into loyal advocates.

3. The Synthesis of Art and Commerce
We operate at the intersection of creativity and business. Our function is to seamlessly blend artistic expression with strategic marketing objectives. Whether it's a brand film, a digital campaign, or a corporate presentation, we ensure that the final product is not only aesthetically stunning but also drives measurable results.

4. A Hub for Visionary Collaboration
IMAGICA BY HVRS serves as a collaborative platform where your vision meets our expertise. We function as an extension of your team, offering a suite of services—from creative direction and video production to digital strategy and brand development—all designed to bring your "imagine if..." moments to life.

In Essence:
If you have a vision that feels too vast, an idea that seems too complex, or a brand story that remains untold, IMAGICA BY HVRS is your destination.

We don't just create; we imagine, explain, and execute. We are the architects of your imagination."

### Code Generation Prompt

> "Based on the content model I created for IMAGICA BY HVRS, now build a complete web application that showcases this content. Include a modern, responsive design with proper navigation, content display, and user-friendly interface."

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## 🛠 Technologies

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **CMS**: Cosmic
- **Markdown**: React Markdown with GitHub Flavored Markdown
- **Icons**: Lucide React
- **Font**: Inter

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ or Bun
- Cosmic account with bucket access
- Environment variables configured

### Installation

1. Clone this repository
2. Install dependencies:
```bash
bun install
```

3. Set up your environment variables:
```bash
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key  # Optional for write operations
```

4. Run the development server:
```bash
bun dev
```

5. Open [http://localhost:3000](http://localhost:3000) to view the application

## 📦 Cosmic SDK Examples

The application demonstrates various Cosmic SDK patterns:

### Fetching Projects with Connected Services
```typescript
const response = await cosmic.objects
  .find({ type: 'projects' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(2); // Includes nested service objects
```

### Filtering by Select-Dropdown Values
```typescript
const insights = await cosmic.objects
  .find({ 
    type: 'creative-insights',
    'metadata.topic.key': 'storytelling'
  })
  .props(['id', 'title', 'slug', 'metadata']);
```

## 🎨 Cosmic CMS Integration

This application is built to work seamlessly with your Cosmic content structure:

- **Projects**: Portfolio pieces with galleries and service connections
- **Services**: Agency offerings with deliverables and categories
- **Creative Insights**: Blog posts with topics and rich content
- **Case Studies**: Detailed transformation stories (optional)

Content is managed entirely through Cosmic, allowing for real-time updates without code changes.

## 🌐 Deployment Options

### Vercel (Recommended for Next.js)
1. Connect your GitHub repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy with automatic CI/CD

### Netlify
1. Connect repository to Netlify
2. Configure build settings:
   - Build command: `bun run build`
   - Publish directory: `.next`
3. Set environment variables
4. Deploy

### Environment Variables
Configure these in your hosting platform:
- `COSMIC_BUCKET_SLUG`
- `COSMIC_READ_KEY`
- `COSMIC_WRITE_KEY` (if needed)

---

Built with [Cosmic](https://www.cosmicjs.com/docs) - The API-first CMS for modern applications

<!-- README_END -->