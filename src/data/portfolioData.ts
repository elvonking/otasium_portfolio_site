export type ProjectCategory = 'all' | 'analytics' | 'engineering' | 'ml';

export interface ProjectMetric {
  label: string;
  value: string;
  context?: string;
}

export interface PipelineStage {
  id: string;
  step: string;
  title: string;
  subtitle: string;
  tables: string[];
  detail: string;
  highlight: string;
}

export interface PortfolioProject {
  id: string;
  repoName: string;
  title: string;
  kicker: string;
  category: Exclude<ProjectCategory, 'all'>[];
  primaryLanguage: string;
  updatedAt: string;
  featured?: boolean;
  repoUrl: string;
  liveUrl?: string;
  summary: string;
  problem: string;
  solution: string;
  impact: string[];
  stack: string[];
  metrics: ProjectMetric[];
  architecture?: string[];
  codeSnippet?: {
    label: string;
    language: string;
    code: string;
  };
}

export type RoleFocus = 'all' | 'analytics' | 'engineering';

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  domain: string;
  focus: ('analytics' | 'engineering')[];
  bullets: {
    text: string;
    tag: 'analytics' | 'engineering' | 'both';
  }[];
  tools: string[];
}

export interface CapabilityGroup {
  id: string;
  index: string;
  title: string;
  description: string;
  items: string[];
}

export interface WritingLink {
  title: string;
  platform: string;
  description: string;
  url: string;
}

export const RESUME_PDF_PATH = `${import.meta.env.BASE_URL}assets/aistudio/Elvis_Otwoma___Senior_Data_Analyst_Resume_b323bbdf.pdf`;

export const PROFILE = {
  name: 'Elvis Otwoma',
  handle: 'elvonking',
  location: 'Nairobi, Kenya',
  email: 'elvisotwoma@gmail.com',
  phone: '+254 704 816 774',
  headline:
    'Turning raw operational data into warehouse systems and executive decisions.',
  subheadline:
    'Data Analytics Lead and Analytics Engineer with 5+ years across fintech, SaaS, and consulting. I architect reliable SQL/dbt warehouses, automate BI environments, and run experimentation that moves revenue and retention.',
  githubBio:
    'I am a Software Engineer with a focus on data. Over the last 5 years, I have worked in Data Science and Analytics Engineering in Fintech and Consulting firms.',
  links: {
    github: 'https://github.com/elvonking',
    linkedin: 'https://www.linkedin.com/in/otwoma-elvis',
    tableau: 'https://public.tableau.com/app/profile/otasium',
    devto: 'https://dev.to/otasium',
    website: 'https://www.otasium.com',
    rshiny: 'https://pk3yg8-elvis-otwoma.shinyapps.io/elvis_visualizations_portfolio/',
  },
  education: {
    degree: 'Bachelor of Engineering in Electrical and Telecommunications Engineering',
    school: 'Moi University',
  },
};

export const HERO_STATS = [
  {
    value: '5+ Years',
    label: 'Analytics & engineering experience',
    detail: 'Ezra, Cheqroom, IDinsight, Irembo, Apollo Agriculture, PwC',
  },
  {
    value: '68,819',
    label: 'Raw rows reconciled in DuckDB',
    detail: 'Northstar Cloud SaaS warehouse · 16/16 DQ tests passing',
  },
  {
    value: '60% Faster',
    label: 'Experiment monitoring setup',
    detail: 'Automated A/B testing pipelines at Apollo Agriculture',
  },
  {
    value: '2,000+',
    label: 'Households surveyed & modeled',
    detail: 'Multi-county policy datasets & QA pipelines at IDinsight',
  },
];

export const FLAGSHIP_PIPELINE_STAGES: PipelineStage[] = [
  {
    id: 'raw',
    step: '01',
    title: 'Raw Operational Sources',
    subtitle: 'CRM, billing webhooks & telemetry',
    tables: [
      'crm_leads.csv (32.9K)',
      'crm_deals.csv (18.5K)',
      'product_events.csv (14.5K)',
      'subscription_events.jsonl (2.7K)',
      'marketing_spend.csv (225)',
    ],
    detail:
      'Ingests messy multi-system extracts spanning Jan 2024 – Dec 2026, including duplicate leads, malformed JSONL webhook payloads, and unaligned attribution timestamps.',
    highlight: '68,819 raw rows ingested',
  },
  {
    id: 'staging',
    step: '02',
    title: 'Staging & Data Quality',
    subtitle: 'Cleanse, deduplicate & quarantine',
    tables: [
      'staging.stg_crm_leads',
      'staging.stg_crm_deals',
      'staging.stg_subscriptions',
      'staging.stg_product_events',
      'dq_checks (16 assertions)',
    ],
    detail:
      'Standardizes timestamps, resolves entity keys, quarantines bad records, and runs 16 automated data quality assertions before promoting rows into dimensional models.',
    highlight: '16 / 16 DQ tests passing',
  },
  {
    id: 'mart',
    step: '03',
    title: 'Star Schema & dbt Layer',
    subtitle: 'Dimensional modeling & unit economics',
    tables: [
      'analytics.dim_customers',
      'analytics.dim_channels',
      'analytics.dim_plans',
      'analytics.dim_dates',
      'analytics.fct_subscriptions',
      'analytics.fct_leads / fct_deals',
    ],
    detail:
      'Models monthly subscription spines, funnel conversions, cohort NRR, and channel-level LTV:CAC using DuckDB SQL mirrored in a governed dbt project with macros and tests.',
    highlight: '4 dimensions · 4 fact tables',
  },
  {
    id: 'bi',
    step: '04',
    title: 'Executive BI & Board Memo',
    subtitle: 'Interactive views & Tableau exports',
    tables: [
      'dashboard/index.html (3 views)',
      'exports/tableau/ (17 CSVs)',
      'docs/EXECUTIVE_MEMO.md',
    ],
    detail:
      'Delivers reconciled executive reporting for ARR ($7.50M, +113.6% YoY), cohort retention, and activation impact alongside a 1-page board capital allocation recommendation.',
    highlight: '$7.50M ARR · 110.2% NRR',
  },
];

export const NORTHSTAR_CHANNEL_METRICS = [
  {
    channel: 'Partner Referral',
    ltvCac: 14.68,
    nrr: 125.5,
    paybackMonths: 4.1,
    spendShare: '13.9% of spend',
    note: 'Highest efficiency',
  },
  {
    channel: 'Organic Search',
    ltvCac: 9.16,
    nrr: null,
    paybackMonths: null,
    spendShare: '8,324 leads · 83.4% M12 retention',
    note: '2.65× retention vs Paid Social',
  },
  {
    channel: 'Blended Average',
    ltvCac: 6.75,
    nrr: 110.2,
    paybackMonths: 7.7,
    spendShare: '1,154 active logos · $541.70 ARPA',
    note: 'Quick ratio 7.11×',
  },
  {
    channel: 'Paid Social',
    ltvCac: 0.53,
    nrr: 39.3,
    paybackMonths: 19.0,
    spendShare: '18.6% of spend ($638K)',
    note: '31.5% M12 retention · spend leak',
  },
];

export const PROJECTS: PortfolioProject[] = [
  {
    id: 'saas-growth-revenue-analytics',
    repoName: 'saas-growth-revenue-analytics',
    title: 'Northstar Cloud — SaaS Growth & Revenue Analytics',
    kicker: 'Flagship Analytics Engineering · DuckDB · dbt',
    category: ['analytics', 'engineering'],
    primaryLanguage: 'SQL / dbt / JS',
    updatedAt: 'Dec 2026',
    featured: true,
    repoUrl: 'https://github.com/elvonking/saas-growth-revenue-analytics',
    summary:
      'End-to-end B2B SaaS revenue warehouse turning 68,819 messy raw CRM, JSONL billing webhook, product telemetry, and ad-spend rows into a reconciled star schema, 16 passing DQ tests, dbt layer, 17 Tableau CSV exports, a 3-view executive dashboard, and a board memo.',
    problem:
      'Growing B2B SaaS teams often misallocate acquisition spend when CRM leads, Stripe/billing webhooks, product activation logs, and ad-spend data live in siloed, unvalidated tables.',
    solution:
      'Built a 4-layer DuckDB warehouse and mirrored dbt project that deduplicates and quarantines raw operational records, constructs a monthly subscription spine, runs 16 automated data quality assertions, and exposes reconciled marts to both an interactive dashboard and Tableau.',
    impact: [
      'Identified a $638K Paid Social spend leak (18.6% of 36-month spend) delivering only 0.53× LTV:CAC and 39.3% 12M NRR vs. Partner Referral at 14.68× LTV:CAC and 125.5% NRR.',
      'Proved Organic Search generates 16.2% fewer initial leads than Paid Social (8,324 vs. 9,937) yet achieves 2.65× higher 12-month logo retention (83.4% vs. 31.5%).',
      'Pinpointed activation lever: customers completing first_workflow_run within 7 days retain at 87.7% at Month 12 (125.5% NRR) vs. 55.5% (80.8% NRR) — a +32.2 pp retention lift.',
      'Surfaced funnel drop-off: 57.5% of all MQLs (10,425 of 18,123) drop before SQL, with Paid Social alone accounting for 3,444 dropped MQLs.',
      'Segmented headline $7.50M ARR (+113.6% YoY) to reveal Enterprise (51.6% ARR, 119.9% NRR) and Mid-Market (39.6% ARR, 110.4% NRR) masking SMB churn (70.9% NRR).',
    ],
    stack: ['DuckDB 1.4', 'dbt', 'SQL Star Schema', 'Data Quality Tests', 'Tableau Exports', 'JavaScript'],
    metrics: [
      { label: 'Ending ARR', value: '$7.50M', context: '+113.6% YoY' },
      { label: '12M Cohort NRR', value: '110.2%', context: '76.1% M12 retention' },
      { label: 'Blended LTV:CAC', value: '6.75×', context: '7.7 mo payback' },
      { label: 'DQ Assertions', value: '16 / 16', context: 'All passing' },
    ],
    architecture: [
      'Raw Sources (5 messy CSV/JSONL feeds)',
      'Staging Layer (Cleanse, dedupe, quarantine)',
      'Analytics Star Schema (4 dims · 4 facts)',
      'dbt Models & 16 Automated DQ Tests',
      'Executive BI (3-view dashboard + 17 Tableau CSVs)',
      '1-Page Board Recommendation Memo',
    ],
    codeSnippet: {
      label: 'analytics schema — core star relationships',
      language: 'sql',
      code: `dim_channels   1 ──< dim_customers   (channel_id)
dim_channels   1 ──< fct_leads       (attribution)
dim_channels   1 ──< fct_deals       (pipeline)
dim_channels   1 ──< fct_marketing_spend
dim_plans      1 ──< fct_subscriptions (monthly spine)
dim_customers  1 ──< fct_events      (activation tracking)
dim_dates      1 ──< fct_subscriptions (metric_month)`,
    },
  },
  {
    id: 'sales-data-warehouse-sql',
    repoName: 'sales-data-warehouse-sql',
    title: 'Sales Analytics Data Warehouse',
    kicker: 'Analytics Engineering · PostgreSQL · ELT',
    category: ['engineering', 'analytics'],
    primaryLanguage: 'Python / SQL',
    updatedAt: 'Jul 2026',
    featured: true,
    repoUrl: 'https://github.com/elvonking/sales-data-warehouse-sql',
    summary:
      'Production-style ELT sales warehouse built on PostgreSQL with raw, staging, star-schema mart, and analytics view layers, paired with Python/Faker data generation, validation SQL scripts, data dictionary documentation, and a Streamlit dashboard.',
    problem:
      'Operational sales exports rarely enforce referential integrity or surrogate-key consistency, slowing down recurring profit, channel, customer segmentation, and rep-performance reporting.',
    solution:
      'Structured a four-schema PostgreSQL warehouse separating immutable raw loads from cleansed staging tables, a surrogate-key star schema (fact_sales with dim_customer, dim_product, dim_date), and six business-ready analytics views.',
    impact: [
      'Decoupled reporting layers so end users query clean analytics views rather than raw transactional tables.',
      'Preserved natural business keys alongside warehouse surrogate keys for full lineage and auditability.',
      'Documented schema contracts and validation checks inside sql/validation/ and docs/data_dictionary.md.',
    ],
    stack: ['PostgreSQL', 'SQL', 'Python', 'Faker', 'Streamlit', 'Git'],
    metrics: [
      { label: 'Warehouse Layers', value: '4 Schemas', context: 'raw · staging · mart · analytics' },
      { label: 'Star Schema', value: '3 Dims · 1 Fact', context: 'Surrogate keys + lineage' },
      { label: 'Analytics Views', value: '6 Views', context: 'CLV, margin, rep & channel' },
    ],
    architecture: [
      'Python / Faker CSV Generators',
      'PostgreSQL raw schema (immutable)',
      'staging schema (cleanse & validate)',
      'mart star schema (dim_customer, dim_product, dim_date, fact_sales)',
      'analytics views (monthly perf, CLV, segmentation)',
      'Streamlit BI Dashboard',
    ],
    codeSnippet: {
      label: 'Warehouse layer structure',
      language: 'text',
      code: `sales-analytics/
├── scripts/generate_{customers,products,sales}.py
├── sql/
│   ├── schema/       # Raw, staging, mart, analytics DDL
│   ├── staging/      # Cleaning, null handling & type casts
│   ├── mart/         # Star schema with surrogate keys
│   ├── analytics/    # 6 business-ready reporting views
│   └── validation/   # Integrity & business rule checks
├── dashboard/        # Streamlit app
└── docs/data_dictionary.md`,
    },
  },
  {
    id: 'pyspark-pipeline',
    repoName: 'pyspark_pipeline',
    title: 'PySpark ML Classification Pipeline',
    kicker: 'Machine Learning · Distributed Compute',
    category: ['ml', 'engineering'],
    primaryLanguage: 'Python',
    updatedAt: 'Feb 2023',
    repoUrl: 'https://github.com/elvonking/pyspark_pipeline',
    summary:
      'Reusable 4-stage PySpark machine learning pipeline wrapping categorical encoding, vector assembly, and distributed logistic regression behind a clean parameterized interface.',
    problem:
      'Repeating feature preprocessing boilerplate across tabular classification datasets introduces skew between training and inference transformations.',
    solution:
      'Built a composable PySpark Pipeline factory accepting input, target, categorical, and numeric column definitions and returning a fit-ready 4-stage transformer chain.',
    impact: [
      'Standardized encoding and feature assembly across Spark DataFrames using native MLlib stages.',
      'Enabled repeatable fit/transform execution demonstrated in transformer.py.',
    ],
    stack: ['Python', 'PySpark', 'Spark MLlib', 'Logistic Regression'],
    metrics: [
      { label: 'Pipeline Stages', value: '4 Stages', context: 'Index · Encode · Assemble · Train' },
      { label: 'Compute Engine', value: 'Apache Spark', context: 'Distributed tabular ML' },
    ],
    architecture: [
      'StringIndexer (categorical → index)',
      'OneHotEncoder (index → binary vector)',
      'VectorAssembler (numeric + encoded features)',
      'LogisticRegression (distributed training)',
    ],
  },
  {
    id: 'message-streaming',
    repoName: 'message_streaming',
    title: 'Kafka & NiFi Streaming Flow',
    kicker: 'Data Engineering · Event Streaming',
    category: ['engineering'],
    primaryLanguage: 'Python',
    updatedAt: 'Feb 2023',
    repoUrl: 'https://github.com/elvonking/message_streaming',
    summary:
      'Event-streaming ingestion prototype routing real-time messages between Apache NiFi input/output ports and an Apache Kafka topic.',
    problem:
      'Exploring decoupled event ingestion patterns for moving operational messages reliably without tight producer-consumer coupling.',
    solution:
      'Configured an Apache NiFi flow that ingests payloads from an input port, publishes them to a Kafka topic, and routes downstream reads to an output port.',
    impact: [
      'Hands-on foundation for streaming architectures later applied alongside enterprise analytics stacks.',
    ],
    stack: ['Apache Kafka', 'Apache NiFi', 'Python', 'Streaming ETL'],
    metrics: [
      { label: 'Transport', value: 'Kafka Topic', context: 'Decoupled pub/sub' },
      { label: 'Orchestration', value: 'Apache NiFi', context: 'Input → Broker → Output' },
    ],
    architecture: [
      'NiFi Input Port',
      'PublishKafka Processor',
      'Apache Kafka Topic',
      'ConsumeKafka → Output Port',
    ],
  },
  {
    id: 'learn-hadoop',
    repoName: 'learn_hadoop',
    title: 'Hadoop CSV-to-Parquet ETL',
    kicker: 'Data Engineering · Batch ETL',
    category: ['engineering'],
    primaryLanguage: 'Python',
    updatedAt: 'Feb 2023',
    repoUrl: 'https://github.com/elvonking/learn_hadoop',
    summary:
      'Three-step batch ETL pipeline extracting raw CSV data, applying SQL-expression transformations via selectExpr(), and writing columnar Parquet outputs into HDFS.',
    problem:
      'Raw row-oriented CSV files are slow and storage-heavy for analytical scans across distributed file systems.',
    solution:
      'Implemented a concise Extract → Transform → Load job converting raw CSV inputs through SQL string expressions into analytics-optimized Parquet storage on HDFS.',
    impact: [
      'Demonstrates columnar storage conversion and schema transformation patterns for lakehouse workflows.',
    ],
    stack: ['Hadoop HDFS', 'Python', 'PySpark', 'Parquet', 'SQL'],
    metrics: [
      { label: 'Output Format', value: 'Parquet', context: 'Columnar compression' },
      { label: 'Target Store', value: 'HDFS', context: '3-stage batch ETL' },
    ],
  },
  {
    id: 'elvis-viz-portfolio',
    repoName: 'elvis-viz-portfolio',
    title: 'Interactive RShiny Visualization Portfolio',
    kicker: 'Data Visualization · Live App',
    category: ['analytics'],
    primaryLanguage: 'R',
    updatedAt: 'Feb 2023',
    repoUrl: 'https://github.com/elvonking/elvis-viz-portfolio',
    liveUrl: 'https://pk3yg8-elvis-otwoma.shinyapps.io/elvis_visualizations_portfolio/',
    summary:
      'Published RShiny web application bundling exploratory data visualizations and interactive analytical charts hosted live on ShinyApps.io.',
    problem:
      'Static chart decks limit stakeholders who want to slice dimensions and inspect underlying distributions directly.',
    solution:
      'Engineered an interactive RShiny application enabling self-service exploration across curated datasets and visualization themes.',
    impact: [
      'Deployed live on shinyapps.io as a shareable browser-based analytics showcase.',
    ],
    stack: ['R', 'RShiny', 'Data Visualization', 'Interactive BI'],
    metrics: [
      { label: 'Deployment', value: 'Live App', context: 'Hosted on shinyapps.io' },
      { label: 'Framework', value: 'RShiny', context: 'Reactive R UI' },
    ],
  },
  {
    id: 'cyclistic-case-study',
    repoName: 'cyclistic-case-study',
    title: 'Cyclistic Rideshare Growth Case Study',
    kicker: 'Product Analytics · Case Study',
    category: ['analytics'],
    primaryLanguage: 'R / SQL',
    updatedAt: 'Jul 2026',
    repoUrl: 'https://github.com/elvonking/cyclistic-case-study',
    summary:
      'Behavioral analysis of Chicago Divvy bikeshare trip records (5,824 bikes across 692 docking stations) identifying how annual members differ from casual riders to guide conversion campaigns.',
    problem:
      'Finance determined annual members generate higher profitability than single-ride and full-day casual riders, creating a need for evidence-backed conversion incentives.',
    solution:
      'Analyzed trip usage patterns across rider segments, duration distributions, and station demand to formulate board-ready marketing recommendations.',
    impact: [
      'Translated raw public mobility telemetry into clear rider-segmentation insights and campaign strategy.',
    ],
    stack: ['SQL', 'R', 'Segmentation', 'Behavioral Analytics'],
    metrics: [
      { label: 'Fleet Coverage', value: '5,824 Bikes', context: 'Chicago Divvy system' },
      { label: 'Stations', value: '692 Docks', context: 'City-wide network' },
    ],
  },
  {
    id: 'image-process-api',
    repoName: 'image-process-api',
    title: 'Image Processing & Caching API',
    kicker: 'Backend Engineering · API Design',
    category: ['engineering'],
    primaryLanguage: 'JavaScript / TS',
    updatedAt: 'Feb 2023',
    repoUrl: 'https://github.com/elvonking/image-process-api',
    summary:
      'Service API that dynamically resizes image assets on request and caches transformed artifacts to minimize repeat compute overhead.',
    problem:
      'Re-processing identical media requests adds unnecessary latency and server CPU load.',
    solution:
      'Built an HTTP endpoint with deterministic caching so transformed images are computed once and served directly on subsequent requests.',
    impact: [
      'Reflects software engineering discipline that underpins reliable data APIs, CI/CD standards, and production analytics tooling.',
    ],
    stack: ['Node.js', 'JavaScript', 'REST API', 'Caching'],
    metrics: [
      { label: 'Pattern', value: 'Write-once Cache', context: 'Reduced repeat compute' },
      { label: 'Focus', value: 'API Reliability', context: 'Backend foundation' },
    ],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'ezra',
    role: 'Business Intelligence Specialist',
    company: 'Ezra',
    period: 'Oct 2026 – Present',
    domain: 'Fintech · Executive BI',
    focus: ['analytics'],
    bullets: [
      {
        text: 'Built interactive and automated Tableau dashboards to monitor business performance, track KPIs, and provide actionable insights into customer experience, revenue, and operational performance.',
        tag: 'analytics',
      },
      {
        text: 'Translated business requirements into analytical solutions by working closely with cross-functional stakeholders to define metrics, identify performance gaps, and support data-driven decision-making.',
        tag: 'both',
      },
      {
        text: 'Conducted quantitative analysis of customer, product, financial, and operational data to identify trends, evaluate business performance, and generate insights supporting strategic decisions.',
        tag: 'analytics',
      },
    ],
    tools: ['Tableau', 'SQL', 'KPI Modeling', 'Financial & CX Analytics'],
  },
  {
    id: 'cheqroom',
    role: 'Data Analyst',
    company: 'Cheqroom',
    period: 'Jun 2025 – Oct 2025',
    domain: 'B2B SaaS · Analytics Engineering',
    focus: ['engineering', 'analytics'],
    bullets: [
      {
        text: 'Developed scalable data pipelines for financial and operational analytics using Fivetran, Snowflake, and dbt ensuring reliable reporting.',
        tag: 'engineering',
      },
      {
        text: 'Designed customer analytics models integrating CRM, product usage, and billing data to identify churn risks and lifecycle trends.',
        tag: 'both',
      },
      {
        text: 'Implemented KPI monitoring frameworks tracking engagement, retention, and revenue performance across leadership dashboards.',
        tag: 'analytics',
      },
      {
        text: 'Designed standardized customer analytics dashboards enabling self-service insights and reducing turnaround time for CX reporting.',
        tag: 'analytics',
      },
      {
        text: 'Automated data quality validation processes improving accuracy and trust in executive reporting.',
        tag: 'engineering',
      },
    ],
    tools: ['Snowflake', 'dbt', 'Fivetran', 'SQL', 'Data Quality Automation'],
  },
  {
    id: 'idinsight',
    role: 'DataDelta Associate',
    company: 'IDinsight',
    period: 'Jun 2023 – Jun 2025',
    domain: 'Social Impact & Policy Research',
    focus: ['analytics', 'engineering'],
    bullets: [
      {
        text: 'Led analytics for large-scale datasets including surveys of 2,000+ households across multiple counties supporting government decision-making.',
        tag: 'analytics',
      },
      {
        text: 'Analyzed datasets to identify service delivery gaps and citizen experience trends influencing policy design.',
        tag: 'analytics',
      },
      {
        text: 'Built structured datasets and analysis pipelines enabling repeatable reporting and performance monitoring.',
        tag: 'engineering',
      },
      {
        text: 'Developed data governance and quality assurance frameworks ensuring consistency and reliability across research datasets.',
        tag: 'engineering',
      },
    ],
    tools: ['Python', 'R', 'STATA', 'Survey Analytics', 'Data Governance'],
  },
  {
    id: 'irembo',
    role: 'Senior Data Analyst',
    company: 'Irembo',
    period: 'Jun 2023 – Jan 2024',
    domain: 'GovTech · Modern Data Stack',
    focus: ['engineering', 'analytics'],
    bullets: [
      {
        text: 'Migrated BI infrastructure to a modern analytics stack (dbt, Apache Doris, Superset), improving scalability and reporting efficiency.',
        tag: 'engineering',
      },
      {
        text: 'Integrated GA4 digital analytics into product data models enabling product performance tracking and experimentation.',
        tag: 'both',
      },
      {
        text: 'Built operational dashboards monitoring service usage, performance metrics, and user behavior trends.',
        tag: 'analytics',
      },
      {
        text: 'Implemented CI/CD analytics workflows and governed BI repository standards.',
        tag: 'engineering',
      },
    ],
    tools: ['dbt', 'Apache Doris', 'Apache Superset', 'GA4', 'CI/CD', 'Git'],
  },
  {
    id: 'apollo',
    role: 'Data Analyst',
    company: 'Apollo Agriculture',
    period: 'Jun 2022 – Jun 2023',
    domain: 'AgriTech · Experimentation & Growth',
    focus: ['analytics', 'engineering'],
    bullets: [
      {
        text: 'Built analytics pipelines supporting experimentation and A/B testing, reducing monitoring setup time by 60%.',
        tag: 'engineering',
      },
      {
        text: 'Developed automated dashboard replication systems enabling faster partner onboarding and reporting access.',
        tag: 'engineering',
      },
      {
        text: 'Developed executive dashboards tracking customer acquisition, retention, and campaign performance.',
        tag: 'analytics',
      },
    ],
    tools: ['SQL', 'Python', 'A/B Testing', 'Dashboard Automation'],
  },
  {
    id: 'pwc',
    role: 'Deals Associate',
    company: 'PwC',
    period: 'Jul 2021 – May 2022',
    domain: 'Advisory · Financial Analytics',
    focus: ['analytics'],
    bullets: [
      {
        text: 'Analyzed large and complex datasets identifying operational efficiencies and cost savings opportunities.',
        tag: 'analytics',
      },
      {
        text: 'Built dashboards and analytics reports used by client leadership to guide strategic decisions.',
        tag: 'analytics',
      },
      {
        text: 'Coordinated stakeholder engagement and communicated analytical insights during project implementation.',
        tag: 'analytics',
      },
    ],
    tools: ['Excel / SQL', 'BI Reporting', 'Financial Analysis', 'Stakeholder Advisory'],
  },
];

export const CAPABILITIES: CapabilityGroup[] = [
  {
    id: 'engineering',
    index: '01',
    title: 'Data Engineering & Platforms',
    description:
      'Production ELT pipelines, dimensional warehouses, streaming ingestion, and CI/CD governance.',
    items: [
      'Snowflake',
      'dbt',
      'Fivetran',
      'DuckDB',
      'Apache Doris',
      'Hadoop / HDFS',
      'PySpark',
      'Apache Kafka',
      'Apache NiFi',
      'Git & CI/CD',
    ],
  },
  {
    id: 'languages',
    index: '02',
    title: 'Languages & Data Modeling',
    description:
      'Analytical and systems languages for transformation, statistical work, and API development.',
    items: [
      'SQL (PostgreSQL, MySQL)',
      'Python',
      'R',
      'STATA',
      'Star Schema Modeling',
      'TypeScript / JavaScript',
    ],
  },
  {
    id: 'bi',
    index: '03',
    title: 'BI & Executive Visualization',
    description:
      'Self-service reporting environments designed for clarity, speed, and executive trust.',
    items: [
      'Tableau',
      'Power BI',
      'Apache Superset',
      'Sigma',
      'Metabase',
      'Redash',
      'RShiny',
      'Streamlit',
    ],
  },
  {
    id: 'analytics',
    index: '04',
    title: 'Analytics & Decision Science',
    description:
      'Connecting statistical rigor and experimentation directly to business unit economics.',
    items: [
      'Experimentation (A/B Testing)',
      'Statistical Analysis',
      'Predictive Modeling',
      'Cohort & Retention Analytics',
      'KPI & Governance Frameworks',
      'Data Quality Validation',
    ],
  },
];

export const PUBLIC_PROFILES: WritingLink[] = [
  {
    title: 'GitHub — elvonking',
    platform: 'Open Source & Pipelines',
    description:
      '13 public repositories covering DuckDB/dbt warehouses, PostgreSQL ELT, PySpark ML, Kafka streaming, and RShiny apps.',
    url: 'https://github.com/elvonking',
  },
  {
    title: 'Tableau Public — otasium',
    platform: 'Interactive Dashboards',
    description:
      'Published executive dashboards and exploratory visual analytics stories built in Tableau.',
    url: 'https://public.tableau.com/app/profile/otasium',
  },
  {
    title: 'Dev.to — otasium',
    platform: 'Technical Writing',
    description:
      'Articles and notes documenting data engineering, SQL analytics, and software practice.',
    url: 'https://dev.to/otasium',
  },
  {
    title: 'otasium.com',
    platform: 'Personal Site',
    description:
      'Home on the web linking analytics projects, essays, and public work.',
    url: 'https://www.otasium.com',
  },
];
