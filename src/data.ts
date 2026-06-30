import { 
  TrendingUp, 
  Globe, 
  Search, 
  Megaphone, 
  Mail, 
  Code, 
  Palette, 
  Video, 
  Users, 
  Layers, 
  BarChart, 
  Zap, 
  FileText, 
  Target,
  Smartphone,
  Award,
  Shield,
  Clock,
  CheckCircle2,
  ThumbsUp
} from 'lucide-react';

export interface Service {
  id: string;
  name: string;
  category: 'seo_ppc' | 'social_influencer' | 'design_creative' | 'growth_outreach';
  icon: any; // Lucide icon reference
  shortDesc: string;
  fullDesc: string;
  benefits: string[];
  features: string[];
  faqs: { question: string; answer: string }[];
  price?: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  client: string;
  category: string;
  image: string;
  metrics: string;
  description: string;
  results: string[];
  beforeAfter?: { before: string; after: string };
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  review: string;
  rating: number;
  image: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  socials: { linkedin?: string; twitter?: string; email?: string };
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: 'SEO' | 'Marketing' | 'Social Media' | 'Business Tips' | 'Google Updates';
  author: string;
  image: string;
  readTime: string;
  date: string;
  views: number;
}

export const CATEGORIES = {
  seo_ppc: 'Search & Performance Ads',
  social_influencer: 'Social & Influencer Marketing',
  design_creative: 'Design & Creative Studio',
  growth_outreach: 'Growth & Marketing Automation'
};

export const SERVICES: Service[] = [
  {
    id: 'seo',
    name: 'Search Engine Optimization (SEO)',
    category: 'seo_ppc',
    icon: Search,
    shortDesc: 'Dominate organic search results, attract high-intent traffic, and scale authority with Blackstone SEO.',
    fullDesc: 'Blackstone SEO is a data-driven organic growth framework. We bypass standard keyword stuffing and build semantic topical authority, clean Technical SEO architectures, and contextually relevant high-authority backlinks. This ensures you dominate search keywords that drive high-intent commercial buyers.',
    benefits: [
      'Increase organic inbound leads by up to 180%',
      'Sustain high traffic levels without monthly ad spend overhead',
      'Build long-term brand equity and industry authority'
    ],
    features: [
      'Topical Authority Mapping & Core Semantic Hubs',
      'Full technical SEO audit & PageSpeed optimizations',
      'High-authority Editorial Backlink Acquisition',
      'Local SEO & Schema Markup Injection'
    ],
    faqs: [
      { question: 'How long does SEO take to show results?', answer: 'Most clients begin seeing noticeable improvements in organic impressions and rank movements within 60 to 90 days, with substantial lead-generation growth occurring around months 4 to 6.' },
      { question: 'Do you guarantee number 1 rankings?', answer: 'No ethical agency guarantees absolute rank positions due to constant search algorithm updates. However, we guarantee standard-setting execution and consistent organic growth in high-intent keyword impressions.' }
    ],
    price: 'Starting at $2,500 / month'
  },
  {
    id: 'google-ads',
    name: 'Google Ads (PPC)',
    category: 'seo_ppc',
    icon: Target,
    shortDesc: 'Launch laser-targeted Search and Shopping campaigns with maximized ROI and optimized CPA.',
    fullDesc: 'Reach buyers exactly when they are ready to purchase. Our PPC services structure campaigns mathematically to lower Cost Per Click (CPC) and dramatically increase conversion rates across Google Search, Display, and Performance Max channels.',
    benefits: [
      'Immediate top-of-page visibility for premium search queries',
      'Predictable scaling through continuous conversion optimization',
      'Lower acquisition cost by weeding out non-converting keywords'
    ],
    features: [
      'Negative Keyword Siloing & Single-Intent Ad Groups',
      'Performance Max (P-Max) Campaign Architecture',
      'Dynamic Retargeting and Bid Optimization',
      'Ad Copy AB Testing & Responsive Ad Layouts'
    ],
    faqs: [
      { question: 'What is the minimum ad budget you work with?', answer: 'We typically recommend a minimum Google Ads spend of $1,500/month to guarantee sufficient statistical feedback, though we can manage campaigns of all scales.' }
    ],
    price: 'Starting at $1,500 / month + % of spend'
  },
  {
    id: 'youtube-marketing',
    name: 'YouTube Marketing & Ads',
    category: 'seo_ppc',
    icon: Video,
    shortDesc: 'Engage prime audiences with cinematic video ads, organic channel growth, and dynamic visual campaigns.',
    fullDesc: 'YouTube is the second largest search engine. We build custom visual campaigns that capture attention in the first 5 seconds, combined with native channel optimization to grow high-value subscribers and generate inbound buyers.',
    benefits: [
      'Establish visual authority and high emotional resonance',
      'Leverage powerful contextual and demographic targeting',
      'Re-engage website visitors with compelling video retargeting'
    ],
    features: [
      'In-Stream and Bumper Ad Design & Production',
      'Channel optimization (Title, Tags, Descriptions, Schema)',
      'Custom luxury thumbnails and cinematic intros',
      'Precise interest and behavioral targeting setups'
    ],
    faqs: [
      { question: 'Do you write the scripts for the videos?', answer: 'Yes, we provide full scriptwriting, storyboard concepts, and video editing to ensure professional, high-converting agency-level video creatives.' }
    ]
  },
  {
    id: 'analytics-reporting',
    name: 'Analytics & Advanced Reporting',
    category: 'seo_ppc',
    icon: BarChart,
    shortDesc: 'Unified marketing analytics pipelines, custom Looker Studio dashboards, and business intelligence.',
    fullDesc: 'Stop guessing which channel is performing. We connect Google Analytics 4, Meta Pixel, and CRM systems into clean, transparent Looker Studio dashboards. Track every dollar, click, lead, and sale with absolute precision.',
    benefits: [
      '100% transparency of marketing spend and performance',
      'Data-driven insights to cut waste and scale winning channels',
      'Automated real-time executive dashboard reports'
    ],
    features: [
      'GA4 Advanced Event Tracking & Conversion Paths',
      'Looker Studio Custom Corporate Dashboard Creation',
      'Multi-touch attribution modeling',
      'Server-side tracking (GTM Server Container)'
    ],
    faqs: [
      { question: 'Is dashboard setup included in all packages?', answer: 'Yes, all of our monthly retainer programs include full analytics setup and custom dashboard creation at no additional charge.' }
    ]
  },
  {
    id: 'social-media',
    name: 'Social Media Marketing',
    category: 'social_influencer',
    icon: Megaphone,
    shortDesc: 'Elevate organic presence, foster community engagement, and establish authentic brand authority.',
    fullDesc: 'Build a premium community across LinkedIn, Instagram, and TikTok. We engineer custom content matrices that align with your brand voice, combining high-quality visual aesthetics with copy that sparks valuable organic shares.',
    benefits: [
      'Build strong emotional loyalty and community interaction',
      'Consistent, high-quality publishing scheduled automatically',
      'Convert silent followers into active brand advocates'
    ],
    features: [
      'Premium Custom Grid & Feed Aesthetic Design',
      'Top-tier copywriting and high-converting hooks',
      'Community outreach and comment moderation',
      'Platform-specific format structuring (Reels, Carousels)'
    ],
    faqs: [
      { question: 'Which platforms should my brand focus on?', answer: 'For B2B brands, we focus heavily on LinkedIn and Twitter. For lifestyle, retail, luxury, or consumer brands, we prioritize Instagram, TikTok, and YouTube.' }
    ],
    price: 'Starting at $1,800 / month'
  },
  {
    id: 'facebook-ads',
    name: 'Facebook & Instagram Ads',
    category: 'social_influencer',
    icon: Users,
    shortDesc: 'Scale revenue with high-ROAS social ads, custom dynamic creatives, and multi-stage funnel retargeting.',
    fullDesc: 'We build high-converting paid social campaigns on Meta. By using advanced Conversions API (CAPI) setups, server-side tracking, and custom-designed visual creators, we target lookalike and interest-matched groups to scale your product sales or service inquiries.',
    benefits: [
      'Rapid audience expansion and lead-acquisition scaling',
      'Robust retargeting funnels that rescue abandoned checkouts',
      'Highly targeted local or global advertising reach'
    ],
    features: [
      'Creative AB testing (Cinematic Reels vs. High-End Carousels)',
      'Meta Conversions API (CAPI) & Pixel Setup',
      'Lookalike audience modeling and hyper-targeting',
      'Custom conversion funnel mapping and lead ads'
    ],
    faqs: [
      { question: 'How do you handle changes to iOS tracking?', answer: 'We use server-side tracking via Meta Conversions API (CAPI) alongside first-party cookies to bypass browser-level restrictions, capturing clean performance data.' }
    ],
    price: 'Starting at $2,000 / month + % of spend'
  },
  {
    id: 'influencer-marketing',
    name: 'Influencer Marketing',
    category: 'social_influencer',
    icon: Award,
    shortDesc: 'Partner with creators, build real authority, and expand trust through custom brand placements.',
    fullDesc: 'Leverage the authority of trusted voices in your industry. We scout, negotiate, manage, and optimize influencer campaigns that drive high trust and immediate brand awareness.',
    benefits: [
      'Instant access to pre-qualified trust-based audiences',
      'High-quality user generated content (UGC) for paid ads',
      'Boosted social validation and visual endorsement'
    ],
    features: [
      'Influencer outreach, matching, and legal contracting',
      'Creative direction & content standard guidelines',
      'UGC licensing for marketing amplification',
      'ROI tracking of individual influencer referral codes'
    ],
    faqs: [
      { question: 'Do you work with micro-influencers?', answer: 'Yes! Micro-influencers often maintain the highest engagement rates and provide outstanding cost-efficiency for brand activations.' }
    ]
  },
  {
    id: 'website-design',
    name: 'Website Design & UX',
    category: 'design_creative',
    icon: Palette,
    shortDesc: 'Cinematic corporate websites, premium UI/UX, and conversion-focused layouts with elegant style.',
    fullDesc: 'Your website is the centerpiece of your brand. We design luxury, bespoke, high-end interfaces that present your corporate values in a striking visual frame, keeping bounce rates low and conversions high.',
    benefits: [
      'Exquisite, high-end brand presentation that commands respect',
      'Intuitive user journeys that naturally guide actions',
      'Perfect mobile responsive visual layouts'
    ],
    features: [
      'Bespoke Figma prototype wireframes',
      'High-end typography and spatial balancing',
      'Interactive animations and glassmorphic styling',
      'Optimized information architecture and heatmaps'
    ],
    faqs: [
      { question: 'Can you redesign our existing corporate website?', answer: 'Absolutely. We specialize in comprehensive website redesigns, preserving search engine ranks while completely updating the UX.' }
    ]
  },
  {
    id: 'website-development',
    name: 'Website Development',
    category: 'design_creative',
    icon: Code,
    shortDesc: 'Blazing-fast, SEO-optimized, highly secure enterprise-ready full-stack applications and static pages.',
    fullDesc: 'We bring designs to life with top-tier, lightweight, and modern code bases. Using high-performance frameworks like Next.js, React, and Tailwind, we create lightning-fast pages that score 95+ on Google PageSpeed Insights.',
    benefits: [
      'Near-instant page loading times for high-retention rates',
      'Scalable, robust codebase that is clean and secure',
      'Seamless CMS integrations for easy client edits'
    ],
    features: [
      'React / Next.js / Tailwind high-performance coding',
      'Interactive UI and smooth framer-motion micro-interactions',
      'Enterprise-grade security and full-scale responsiveness',
      'Headless CMS connections and custom database integrations'
    ],
    faqs: [
      { question: 'Do you build custom ecommerce shops?', answer: 'Yes, we develop fully-featured custom Shopify, Woo, and headless commerce shops designed for ultra-fast transactions.' }
    ],
    price: 'Starting at $5,000 / project'
  },
  {
    id: 'branding-logo',
    name: 'Branding & Logo Design',
    category: 'design_creative',
    icon: Shield,
    shortDesc: 'Cohesive brand identities, luxury guidelines, logo suites, and distinct corporate guidelines.',
    fullDesc: 'Design a visual legacy. We build brand guidelines, custom primary logos, color systems, and typographic pairings that convey premium, high-value corporate authority.',
    benefits: [
      'Establish a unique, highly recognizable visual space',
      'Command higher pricing through superior premium branding',
      'Maintain absolute design consistency across all digital portals'
    ],
    features: [
      'Premium vector brand identity suite creation',
      'Luxury corporate typography and color standards',
      'Custom iconography & business stationery design',
      'Comprehensive Brand Guidelines and assets book'
    ],
    faqs: [
      { question: 'What deliverables are included with branding?', answer: 'You receive all vector source files, complete typography packages, color palettes, and a comprehensive brand style guide PDF.' }
    ],
    price: 'Starting at $3,500 / project'
  },
  {
    id: 'content-marketing',
    name: 'Content & Email Marketing',
    category: 'growth_outreach',
    icon: Mail,
    shortDesc: 'Premium editorial articles, newsletter automation, and direct customer engagement systems.',
    fullDesc: 'Nurture cold leads into eager advocates. We write educational, high-retention content calendars and create structured email sequences that deliver persistent conversion value.',
    benefits: [
      'Drive repeat purchases and high customer lifetime value',
      'Educate and qualify cold leads through automated channels',
      'Expand brand recall with regular organic newsletter updates'
    ],
    features: [
      'Automated email flow mapping (Welcome, Abandoned Cart)',
      'High-performance editorial newsletters and copy',
      'Segmentation of leads by behavior and demographic',
      'Weekly or monthly editorial blog publication'
    ],
    faqs: [
      { question: 'Which email platforms do you support?', answer: 'We are official partners with Klaviyo, Mailchimp, and ActiveCampaign, and can integrate with any modern CRM platform.' }
    ]
  },
  {
    id: 'lead-generation',
    name: 'Lead Generation & Automation',
    category: 'growth_outreach',
    icon: Zap,
    shortDesc: 'Automate sales funnels, generate pre-qualified meetings, and boost pipeline efficiency.',
    fullDesc: 'Replace static forms with high-converting interactive flow charts, cost calculators, or booking wizards. We build full automated pipelines that capture, filter, qualify, and book leads directly into your calendar.',
    benefits: [
      'Pre-qualify leads so your sales team only speaks to high-intent buyers',
      'Save hours of manual follow-up with auto-response pipelines',
      'Track conversion paths to understand exactly where deals originate'
    ],
    features: [
      'Interactive Consultation Wizards & Booking Calendars',
      'CRM integrations (HubSpot, Salesforce, Pipedrive)',
      'Sms & Email notification sequences',
      'Lead magnet design and landing page hubs'
    ],
    faqs: [
      { question: 'Can you integrate this into our existing CRM?', answer: 'Yes, we build custom API webhooks and native connectors to sync all inbound form leads with your selected sales tool instantly.' }
    ],
    price: 'Starting at $2,000 / month'
  }
];

export const PORTFOLIO: PortfolioItem[] = [
  {
    id: 'lux-estates',
    title: 'Aura Real Estate: Digital Rebrand & Lead Generation',
    client: 'Aura Premium Estates',
    category: 'Design & Lead Gen',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200',
    metrics: '+340% Booked Viewings',
    description: 'Bespoke design, professional high-end ad funneling, and full local search optimization for a leading high-end real estate provider.',
    results: [
      'Designed a custom glassmorphic premium web showcase.',
      'Launched high-ROAS targeted search and Meta lead campaigns.',
      'Secured over 450 verified million-dollar home viewing requests within 90 days.'
    ],
    beforeAfter: {
      before: '12 leads/month, outdated unresponsive template, high bounce rate.',
      after: '85+ pre-qualified viewings/month, luxury speed-optimized asset, 2.1s load.'
    }
  },
  {
    id: 'nordic-chrono',
    title: 'Nordic Chrono: E-commerce Scaling & PPC Campaign',
    client: 'Nordic Chrono Horology',
    category: 'PPC & Growth',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=1200',
    metrics: '4.8x Ad Return (ROAS)',
    description: 'Deploying high-impact Google Shopping and Instagram dynamic ad creative sequences for an elite luxury watch brand.',
    results: [
      'Created cinematic dynamic carousel ad designs.',
      'Structured server-side Google Conversions tracking.',
      'Achieved a sustained 4.8x Return on Ad Spend over an 8-month scaling cycle.'
    ],
    beforeAfter: {
      before: '1.2x ROAS, inconsistent attribution, tracking gaps.',
      after: '4.8x ROAS, fully audited attribution, $120k scaling per month.'
    }
  },
  {
    id: 'apex-law',
    title: 'Apex Global: Organic Topical SEO Authority',
    client: 'Apex Corporate Law',
    category: 'SEO & Content',
    image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=1200',
    metrics: 'Top 3 Organic Search Rankings',
    description: 'We mapped and created a 50-topic editorial cluster for high-value legal searches, coupled with structural backlink outreach.',
    results: [
      'Achieved position #1 for five primary high-difficulty commercial terms.',
      'Boosted monthly search visibility from 2,000 impressions to 110,000.',
      'Sustained over $35,000/month in equivalent ad value for free.'
    ],
    beforeAfter: {
      before: 'Position #45 for legal queries, zero direct search traffic.',
      after: 'Position #1-3 across target state, 12,000 visitors/month organically.'
    }
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Julianne Vance',
    role: 'VP of Marketing',
    company: 'Aura Premium Estates',
    review: 'Blackstones level of visual sophistication and technical implementation is unmatched. They did not just redesign our corporate portal—they engineered an inbound lead engine that consistently fills our pipeline with luxury home buyers. Truly premium partner.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=300'
  },
  {
    id: 't2',
    name: 'Marcus Kael',
    role: 'Founder & CEO',
    company: 'Nordic Chrono',
    review: 'Working with Blackstone changed the trajectory of our ecommerce scaling. Their Meta Ads creative optimization is scientific. Our ad return jumped from a breaking-even 1.2x to a massive 4.8x inside of four months. Best investment we made this year.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300'
  },
  {
    id: 't3',
    name: 'Sarah Chen, Esq.',
    role: 'Managing Partner',
    company: 'Apex Global Law',
    review: 'Most SEO providers give you fluff and reports you do not understand. Blackstone mapped out a highly technical authority structure and delivered. We now dominate organic queries in our space, bringing in high-value corporate clients automatically.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=300'
  }
];

export const TEAM: TeamMember[] = [
  {
    id: 'm1',
    name: 'Alexander Sterling',
    role: 'Founder & Principal Director',
    bio: 'A veteran branding strategist with 15+ years of driving high-end brand positions for Nasdaq-listed companies and luxury startups.',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=300',
    socials: { linkedin: '#', twitter: '#', email: 'alexander@blackstonemarketing.com' }
  },
  {
    id: 'm2',
    name: 'Elena Rostova',
    role: 'Chief Creative Officer',
    bio: 'Award-winning visual designer who brings luxury brand stories to life through cinematic styling, premium typography, and clean layouts.',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300',
    socials: { linkedin: '#', email: 'elena@blackstonemarketing.com' }
  },
  {
    id: 'm3',
    name: 'Darius Vance',
    role: 'Head of Growth & Advertising',
    bio: 'Performance marketing scientist managing over $40M in ad spend with absolute mathematical precision and ROI scaling structures.',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=300',
    socials: { linkedin: '#', twitter: '#', email: 'darius@blackstonemarketing.com' }
  }
];

export const INITIAL_BLOGS: BlogPost[] = [
  {
    id: 'b1',
    title: 'Topical Authority: The New Era of Modern Search Engine Optimization',
    excerpt: 'Discover why standard keyword lists are failing and how to build topical clusters that signal absolute search engine dominance.',
    content: `
### The Death of Keyword Stuffing

The era of choosing ten keywords, writing 500-word articles for each, and buying cheap backlinks is officially over. Today, search engine algorithms utilize deep semantic transformer models to evaluate the true *topical authority* of a website.

To win organic rankings in 2026, you must cover an entire subject area thoroughly, proving to search engines that your brand possesses comprehensive domain expertise.

### What is Topical Authority?

Topical authority is a measure of your brand's expertise and credibility in a specific subject area. Rather than optimizing individual pages for specific words, you organize content into cohesive ecosystems consisting of:

1. **Pillar Pages**: Comprehensive, high-level guides covering a broad topic (e.g., "The Complete Guide to Corporate SEO").
2. **Sub-topic Content (Silo Articles)**: Highly focused articles targeting specific sub-questions (e.g., "How to Implement Schema Markup for Corporate Services").
3. **Semantic Linkage**: Intentional, bi-directional internal linking connecting sub-topics directly back to the primary Pillar page.

### The Math Behind Internal Linking

When search bots index your site, they follow links to map relationships. A tightly woven, semantic internal linking structure tells search engines: "This site has answered every related question on this topic." This builds trust, elevating your organic rankings and lowering your acquisition costs.
    `,
    category: 'SEO',
    author: 'Alexander Sterling',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
    readTime: '6 min read',
    date: 'June 18, 2026',
    views: 1420
  },
  {
    id: 'b2',
    title: 'Unlocking 4.5x ROAS: Meta Creative Ad Testing Framework',
    excerpt: 'How our proprietary multi-phase creative matrix bypasses algorithm limits and targets pre-qualified premium leads.',
    content: `
### Scaling Paid Social in a Cookie-less World

With privacy restrictions and browser tracking limitations, standard demographic-based interest targeting on Facebook and Instagram has lost its precision. Today, **your creative content acts as your primary targeting targeting mechanism**.

At Blackstone, we designed a proprietary Multi-Phase Creative Testing Matrix to find winning ads scientifically, before scaling budgets.

### Phase 1: The Anchor Hook Test

We test three distinct hooks in the first 3 seconds of a video or as the headline of an image, keeping the body and offer identical. This isolates the exact message that gets premium buyers to stop scrolling.

- **Hook A**: Pain-point oriented (e.g., "Are you wasting 40% of your Google Ads budget?")
- **Hook B**: Status/Luxury oriented (e.g., "How elite brands command high prices...")
- **Hook C**: Scientific/Direct data (e.g., "The exact framework that doubled our lead flow...")

### Phase 2: Creative Format Expansion

Once a winning hook is identified, we convert that hook into three distinct formats:
1. Cinematic Reels (high production, narrative driven)
2. Minimalist Carousels (high information density, educational)
3. Raw Founders Video (informal, high authenticity)

By letting the format compete, we align with the natural platform preferences of your ideal audience, resulting in steady ROAS improvements.
    `,
    category: 'Social Media',
    author: 'Darius Vance',
    image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=800',
    readTime: '8 min read',
    date: 'May 24, 2026',
    views: 2105
  },
  {
    id: 'b3',
    title: 'Luxury Pricing: How to Command Premium Brand Positions Online',
    excerpt: 'The psychological and design principles that allow elite brands to charge premium rates without client resistance.',
    content: `
### Branding is Not Just a Logo

Why do some brands charge $10,000 for a service while competitors struggle to charge $1,000 for the exact same deliverable? The difference lies in **perceived authority** and visual craft.

When a prospective client lands on a portal that looks identical to standard, generic templates, their brain instantly categorizes the service as a commodity. To charge luxury prices, every visual indicator must convey extreme excellence.

### 1. Spatial Balancing & Negative Space

Low-end sites clutter their headers, sidebars, and banners with infinite options, flash deals, and popups. Premium brands embrace negative space. By giving layout items "room to breathe," you signal: "We do not need to scream for attention. We are highly established."

### 2. High-Contrast Typography

Pairing robust display fonts (such as Space Grotesk or Playfair) with minimalist mono metrics creates an immediate editorial aesthetic. This aesthetic is associated with prestige publications and high-end design houses.

### 3. Human Experience vs. Automation

Show your team. Share behind-the-scenes details of your processes. In a world saturated with generic AI content, showing premium human craft, proprietary research, and physical offices raises trust, removing price resistance instantly.
    `,
    category: 'Business Tips',
    author: 'Elena Rostova',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=800',
    readTime: '5 min read',
    date: 'April 12, 2026',
    views: 954
  }
];

export const FAQS = [
  {
    question: 'What makes Blackstone Marketing different from standard agencies?',
    answer: 'We reject standard volume-based templated marketing. Blackstone works as an elite extension of your leadership team. We build fully custom semantic authority maps, custom design high-converting visual assets, and utilize scientific ad-testing structures to guarantee measurable commercial results.'
  },
  {
    question: 'Do you work with global clients or local startups?',
    answer: 'We design frameworks for both. We scale e-commerce brands and premium B2B consulting firms globally, while simultaneously building dominant local SEO dominance programs for established high-value regional providers.'
  },
  {
    question: 'How do you structure consultation bookings and pricing?',
    answer: 'Every project begins with a 30-minute Strategy Call. After analyzing your current traffic and structural gaps, we provide a customized multi-phase proposal. Monthly retainer packages or project-based designs are available.'
  },
  {
    question: 'Do we receive real-time visibility of campaign performance?',
    answer: 'Yes. You receive real-time Looker Studio dashboards that aggregate your spend, organic rankings, leads, bookings, and conversions, eliminating complex, hard-to-read static reports.'
  },
  {
    question: 'Is there a long-term contract requirement?',
    answer: 'Most of our performance advertising and SEO campaigns run on standard month-to-month retainers with a 30-day notice period, as we prefer to earn your continued partnership through performance.'
  }
];
