/**
 * Single source of truth for open positions. Used by the careers listing and
 * by the application form's role dropdown, so the two can never drift apart.
 */
export type Role = {
  title: string;
  desc: string;
  duration: string;
  location: string;
  type: string;
  stipend: string;
  requirements: string[];
  responsibilities: string[];
};

export const roles: Role[] = [
  {
    title: 'Graphic Design & Video Editing Intern',
    desc: "Join our creative team to design stunning visual content, including posters, social media assets, and high-quality video edits. You'll help shape our brand's visual identity across all digital platforms.",
    duration: '6 months',
    location: 'Hybrid',
    type: 'Internship',
    stipend: 'Performance-based',
    requirements: [
      'Proficiency in tools like Photoshop, Illustrator, Premiere Pro, or After Effects',
      'A strong portfolio showcasing graphic design and video editing skills',
      'Creativity and an eye for detail and visual aesthetics',
      'Ability to understand brand guidelines and translate them into engaging visual assets'
    ],
    responsibilities: [
      'Create high-quality social media graphics, flyers, posters, and web banners',
      'Edit short-form video content (Reels, Shorts, Ads) with dynamic captions and transitions',
      'Collaborate with the content team to bring visual stories to life',
      'Maintain design consistency across all digital assets'
    ]
  },
  {
    title: 'Business Development Executive (Internship)',
    desc: 'Kickstart your career in tech sales. You\'ll learn to identify new business opportunities, generate B2B leads, and assist in closing deals while understanding the software and digital marketing landscape.',
    duration: '6 Months',
    location: 'Hybrid',
    type: 'Internship',
    stipend: 'Performance-based',
    requirements: [
      'Excellent interpersonal skills and convincing verbal communication',
      'Eagerness to learn sales cycles, lead generation, and client pitching',
      'Basic interest in IT services, custom software, and digital marketing',
      'Self-driven mindset to achieve targets and grow professionally'
    ],
    responsibilities: [
      'Assist in identifying potential B2B clients across various sectors',
      'Help initiate sales pitches and schedule service demonstrations',
      'Support the sales team in preparing proposals and contracts',
      'Maintain CRM data and follow up with prospective leads'
    ]
  },
  {
    title: 'Lead Generation Executive',
    desc: 'Identify and qualify potential business prospects, build targeted B2B contact lists, and initiate outbound communication to generate qualified sales opportunities for our tech and marketing solutions.',
    duration: 'Full-time',
    location: 'Hybrid',
    type: 'Full-time',
    stipend: 'Competitive Salary + Performance Incentives',
    requirements: [
      'Any Degree / Diploma in any discipline',
      'Good communication skills (verbal and written)',
      'Familiarity with online research, LinkedIn, and lead sourcing channels',
      'Self-motivated with strong follow-up and organizational abilities'
    ],
    responsibilities: [
      'Conduct market research to identify potential B2B clients and key decision-makers',
      'Build and maintain verified prospect databases and lead pipelines',
      'Initiate outreach via email, LinkedIn, and phone to introduce Hynox services',
      'Qualify inbound and outbound leads and schedule discovery calls for the sales team'
    ]
  },
  {
    title: 'Content Creator',
    desc: 'Produce engaging visual, video, and written content for brand campaigns, social media channels, and client marketing initiatives that capture attention and drive engagement.',
    duration: 'Full-time',
    location: 'Hybrid',
    type: 'Full-time',
    stipend: 'Competitive Salary',
    requirements: [
      'Visual Communication / Mass Communication or Any Degree',
      'Creative skills and a strong portfolio showcasing visual, graphic, or video content',
      'Hands-on familiarity with editing tools (Premiere Pro, CapCut, Canva, Photoshop) and camera handling',
      'Strong pulse on social media trends (Instagram Reels, YouTube Shorts, LinkedIn)'
    ],
    responsibilities: [
      'Conceptualize, script, film, and edit engaging short-form video content and social media assets',
      'Collaborate with the marketing team on creative campaign ideas, UGC videos, and client shoots',
      'Maintain brand consistency and aesthetic quality across all digital platforms',
      'Track trend patterns and post analytics to continually improve content performance'
    ]
  },
  {
    title: 'Digital Marketing Executive',
    desc: 'Plan and execute high-performing multi-channel digital campaigns, optimize paid advertising across Meta and Google, and drive measurable customer acquisition and brand growth.',
    duration: 'Full-time',
    location: 'Hybrid',
    type: 'Full-time',
    stipend: 'Competitive Salary + Performance Incentives',
    requirements: [
      'Any Degree / Diploma in any discipline',
      'Digital marketing knowledge across paid ads, SEO, and social channels',
      'Understanding of analytics tools (Google Analytics, Meta Business Suite, Search Console)',
      'Strong analytical mindset and good communication skills'
    ],
    responsibilities: [
      'Manage and optimize paid ad campaigns on Meta Ads and Google Ads to maximize ROAS',
      'Execute SEO strategies and content optimization to grow organic website traffic',
      'Monitor campaign metrics, track conversion funnels, and prepare analytical reports',
      'Collaborate with designers and content creators to build high-converting ad creatives'
    ]
  },
  {
    title: 'Business Development Executive (BDE)',
    desc: 'Drive revenue growth by building strong client relationships, identifying high-value B2B opportunities, and pitching custom software and digital solutions from lead qualification to deal closure.',
    duration: 'Full-time',
    location: 'Hybrid',
    type: 'Full-time',
    stipend: 'Competitive Salary + Performance Incentives',
    requirements: [
      'Any Degree / Diploma in any discipline',
      'Communication and convincing skills (verbal, presentation, and negotiation)',
      'Basic understanding of IT services, custom software, and digital marketing offerings',
      'Goal-oriented mindset with the ability to manage customer relationships effectively'
    ],
    responsibilities: [
      'Identify and convert high-potential B2B clients in targeted industries',
      'Conduct professional service demonstrations and handle complex client objections',
      'Negotiate terms, prepare detailed service contracts, and close sales',
      'Coordinate with technical and creative teams to ensure seamless client onboarding'
    ]
  },
  {
    title: 'Presenter (Male & Female)',
    desc: 'Be the on-screen face and voice of Hynox and our brand partners. Present engaging social media reels, product walkthroughs, brand stories, and client showcases with energy and confidence.',
    duration: 'Full-time',
    location: 'On-site / Hybrid',
    type: 'Full-time',
    stipend: 'Competitive Salary',
    requirements: [
      'Any Degree in any discipline',
      'Good communication skills in Tamil and English',
      'High confidence and excellent on-camera presence',
      'Expressive body language and ability to deliver scripts naturally'
    ],
    responsibilities: [
      'Host and present short-form video reels, shorts, product explainers, and advertisements',
      'Collaborate with the creative team during scripting and brainstorming sessions',
      'Participate in on-location and studio shoots for client and brand campaigns',
      'Maintain an engaging, authentic presentation style aligned with brand guidelines'
    ]
  },
];

/** Guards against an application arriving for a role that no longer exists. */
export function isValidRoleTitle(title: string | undefined): boolean {
  return !!title && (roles.some((role) => role.title === title) || title === 'Business Development Executive (Full-Time)');
}
