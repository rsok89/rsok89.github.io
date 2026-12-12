export interface RoleBullet {
  label?: string;
  text: string;
}

export interface GoogleRole {
  id: string;
  department: string;
  title: string;
  dates: string;
  initialVisibleCount?: number;
  bullets: RoleBullet[];
}

export interface EarlierRole {
  id: string;
  company: string;
  logoKey: 'pwc' | 'appirio' | 'aeropostale' | 'nbcuniversal' | 'netapp';
  title: string;
  dates: string;
  bullets: string[];
}

export const RESUME_DATA = {
  brand: 'RS.',
  name: 'Randy Sok',
  headline: 'Sr. Principal, Product Strategy - Agentic Data Cloud',
  headshotUrl: './randy-sok-headshot.png',
  pdfUrl: './Randy-Sok-Resume.pdf',
  pdfFilename: 'Randy-Sok-Resume.pdf',
  contact: {
    phoneDisplay: '(408) 802-1753',
    phoneHref: 'tel:(408) 802-1753',
    email: 'randysok@gmail.com',
    emailHref: 'mailto:randysok@gmail.com',
    linkedinLabel: 'LinkedIn',
    linkedinHref: 'https://www.linkedin.com/in/rs89/',
  },
  summary:
    'High-impact Product Strategy & Business Operations Leader with 15+ years of experience driving growth, operational excellence, and data-backed strategies for multi-billion dollar Cloud, SaaS, and GenAI portfolios. Proven track record of architecting scalable go-to-market (GTM) frameworks, building foundational analytics infrastructure, and translating complex market intelligence into high-revenue growth initiatives. Collaborative builder of high-performing cross-functional teams, skilled in aligning product, sales, and engineering to unlock new market opportunities.',
  experienceSpan: '2009 — Present',
  featuredCompany: {
    name: 'Google',
    meta: '2017 — Present · 3 roles',
    roles: [
      {
        id: 'google-data-cloud-ai',
        department: 'Data Cloud & AI',
        title: 'Sr. Principal, Product Strategy - Agentic Data Cloud (L7)',
        dates: 'Sept 2023 – Present',
        initialVisibleCount: 5,
        bullets: [
          {
            label: 'GenAI & BI Product Strategy:',
            text: 'Led GenAI-driven business intelligence product strategy and analytics for Looker, identifying a multi-billion-dollar market transformation opportunity and partnering with GTM to drive significant incremental revenue via targeted growth initiatives.',
          },
          {
            label: 'Knowledge Catalog & AI Strategy:',
            text: 'Led product strategy for Google Data Cloud’s Knowledge Catalog, defining the semantic and metadata foundation to ground data agents in trusted business context and power context-aware analytics, accurate reporting, and reliable AI-driven insights across enterprise data.',
          },
          {
            label: 'Market Sizing & Frameworks:',
            text: 'Co-led the GCP Data & Analytics TAM/SAM market-sizing initiative, designing and operationalizing a refined opportunity-assessment framework (TAM → OSAM → CSAM) that identified a multi-billion-dollar opportunity by FY27.',
          },
          {
            label: 'Competitive Intelligence:',
            text: 'Established the cross-functional GCP Compete Council, authoring deep-dive competitive analyses of major industry events to deliver critical executive intelligence and steer product roadmap priorities.',
          },
          {
            label: 'Pricing & Churn Strategy:',
            text: 'Directed a comprehensive Looker Pricing Investigation and churn analysis, proposing strategic packaging and pricing adjustments to mitigate key churn factors and support scaling toward a multi-billion-dollar TAM by 2030 for a large ARR business.',
          },
          {
            label: 'Growth Optimization:',
            text: 'Championed the BigQuery Trials Revamp Strategy, designing top-of-funnel and onboarding optimizations projected to boost conversion rates from 4% to 7.5%, potentially adding 1,300+ paid customers annually.',
          },
          {
            label: 'AI Enablement & Adoption:',
            text: "Spearheaded the division's inaugural Data Cloud AI-First enablement program to accelerate AI adoption, launching an internal hub, resource toolkits, and weekly training sessions while establishing North Star metrics (tool usage, token consumption, automation levels) to track org-wide impact.",
          },
          {
            label: 'Operating Cadence & Governance:',
            text: 'Revamped and managed core business operating cadences for BI & DA, accelerating executive decision-making and providing pipeline visibility over a multi-billion-dollar migrations pipeline.',
          },
          {
            label: 'Organizational Effectiveness:',
            text: 'Directed organizational effectiveness strategies for the Data & Analytics division, including reviving the Bureaucracy Busters program and executing leadership initiatives based on Googlegeist feedback to improve team health and efficiency.',
          },
          {
            label: 'Analytics Infrastructure:',
            text: 'Designed and launched the foundational DA Datahub and Customer Targeting Dashboard, consolidating usage telemetry and competitor insights to provide a 360-degree customer view for GTM and Product leadership.',
          },
        ],
      },
      {
        id: 'google-chrome-os',
        department: 'Chrome OS',
        title: 'Manager, Product Strategy & Operations (L6)',
        dates: 'June 2018 – Sept 2023',
        bullets: [
          {
            label: 'Team Leadership:',
            text: 'Built and led a high-performing team of 4 managing Commercial Product Operations, encompassing program management (NPI), strategy, and analytics for Chrome Enterprise.',
          },
          {
            label: 'GTM Prioritization:',
            text: 'Developed quantitative opportunity scoring and the Account Deal Blockers framework, aligning Sales and Product Engineering to unblock $32M+ in potential revenue.',
          },
          {
            label: 'Operational Excellence:',
            text: 'Standardized the Chrome GTM feature request pipeline by launching "Feature Planner" to track 1,000+ requests, earning the Chrome Operational Excellence Award for optimizing cross-functional product delivery.',
          },
          {
            label: 'Customer Escalation & SLA Management:',
            text: 'Established a scalable Chrome Data Request process using Buganizer, successfully managing 570+ requests while exceeding SLA targets (2-hour average response, 7-day resolution).',
          },
          {
            label: 'Technical Architecture & Dashboards:',
            text: 'Served as Technical Architect for Project Play Doh, consolidating complex G Suite and Chrome datasets to power executive dashboards tracking enterprise adoption readiness (1,400+ active monthly visits).',
          },
        ],
      },
      {
        id: 'google-people-systems',
        department: 'People Systems Solutions',
        title: 'HCM Solutions Architect',
        dates: 'April 2017 – June 2018',
        bullets: [
          {
            label: 'System Upgrades:',
            text: 'Strategically led bi-annual Workday upgrades (Workday 29 & 30), orchestrating 600+ regression tests with zero business disruption.',
          },
          {
            label: 'Operational Efficiency:',
            text: "Resolved 200+ Workday bugs and feature requests, shrinking the team's queue by 85% and establishing a rapid, same-day response model.",
          },
          {
            label: 'Process Automation:',
            text: 'Automated critical, localized HR processes across 50+ countries, improving data integrity and minimizing payroll risks.',
          },
          {
            label: 'Analytics & UX:',
            text: 'Overhauled Workday reporting infrastructure to reduce critical report generation times from hours to near-instantaneous; redesigned employee-facing portals to enhance user experience.',
          },
        ],
      },
    ] as GoogleRole[],
  },
  earlierCareerSpan: '2009 — 2017',
  earlierCareer: [
    {
      id: 'earlier-pwc',
      company: 'PwC',
      logoKey: 'pwc',
      title: 'Management Consultant (Workday HCM)',
      dates: 'May 2015 – April 2017',
      bullets: [
        'Spearheaded Workday HCM implementations for global Fortune 500 clients, directing cross-functional workstreams across Core HR, Security, and Advanced Analytics to modernize legacy processes.',
        'Advised executive leadership to resolve complex organizational and technical challenges, executing strategic change management programs that optimized workforce productivity.',
      ],
    },
    {
      id: 'earlier-appirio',
      company: 'Appirio',
      logoKey: 'appirio',
      title: 'Management Consultant (HCM Strategy)',
      dates: 'June 2013 – May 2015',
      bullets: [
        'Orchestrated executive alignment workshops to define HCM technology strategy, authoring long-term investment business cases and strategic deployment roadmaps.',
        'Engineered process optimization initiatives and talent infrastructure designs, driving cost reduction and operational efficiencies for client organizations.',
      ],
    },
    {
      id: 'earlier-aeropostale',
      company: 'Aéropostale',
      logoKey: 'aeropostale',
      title: 'Manager - HRIS',
      dates: 'Sept 2012 – June 2013',
      bullets: [
        'Directed the end-to-end SaaS implementation of Ceridian Dayforce HCM (Core HR, Benefits, Payroll), leading cross-functional teams to automate manual retail workflows.',
        'Overhauled the performance management and talent acquisition system architectures, launching standardized evaluation cycles and delivering critical talent metrics to executive leadership.',
      ],
    },
    {
      id: 'earlier-nbcuniversal',
      company: 'NBCUniversal',
      logoKey: 'nbcuniversal',
      title: 'Senior Business System Analyst (HRIS)',
      dates: 'Feb 2012 – Sept 2012',
      bullets: [
        'Architected and executed complex data conversion workstreams (Oracle EBS 11i to SAP ECC 6.0) for core organizational and personnel data.',
        'Managed the localization and deployment of global web-based MSS/ESS tools across 36 countries, implementing robust security models and automated workflows.',
      ],
    },
    {
      id: 'earlier-netapp',
      company: 'NetApp',
      logoKey: 'netapp',
      title: 'Business System Analyst (HRIS)',
      dates: '2009 – 2012',
      bullets: [
        "Optimized and maintained NetApp's PeopleSoft HRMS backend infrastructure, writing custom SQL scripts, integrations, and reports to support global operations.",
        'Led technical integration workstreams for enterprise acquisitions (M&A) and key HR systems (ATS, benefits outsourcing), ensuring seamless data migrations and system continuity.',
      ],
    },
  ] as EarlierRole[],
  education: {
    degree: 'B.S. in Business Administration, San Jose State University, 2009',
    certifications: 'Workday Advanced Reporting, Workday HCM Core, Workday Recruiting',
  },
  offTheClock: [
    {
      title: 'Certified Yoga Instructor / Teacher',
    },
    {
      title: 'Certified Running Coach & Trail Runner',
    },
    {
      title: 'Volunteering',
      subtitle: 'Big Brothers Big Sisters of America (Mentor), Humane Society of Silicon Valley',
    },
  ],
};
