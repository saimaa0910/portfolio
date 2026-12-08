export type TabId = 'home' | 'skills' | 'experience' | 'projects' | 'certifications' | 'contact';

export const NAV_TABS: { id: TabId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Credentials' },
  { id: 'contact', label: 'Contact' },
];

export interface SkillLayer {
  label: string;
  tools: string[];
}

export interface SkillGroup {
  id: string;
  category: string;
  shortLabel: string;
  accent: 'coral' | 'cyan' | 'emerald' | 'amber' | 'violet';
  description: string;
  items: string[];
  layers: SkillLayer[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company?: string;
  location?: string;
  period: string;
  current?: boolean;
  summary: string;
  highlights: {
    area: string;
    detail: string;
    tags: string[];
  }[];
}

export interface PipelineNode {
  stage: string;
  title: string;
  subtitle: string;
  tools: string[];
  details: string[];
}

export interface ProjectCaseStudy {
  id: string;
  badge: string;
  title: string;
  clientDomain: string;
  summary: string;
  metrics: { label: string; value: string }[];
  bullets: string[];
  stack: string[];
  architectureStages: PipelineNode[];
  governanceComparison?: {
    beforeTitle: string;
    beforeItems: string[];
    afterTitle: string;
    afterItems: string[];
  };
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  tier: 'Professional' | 'Associate' | 'Specialization' | 'Accreditation';
  credentialId?: string;
  issued?: string;
  expires?: string;
  verifyUrl?: string;
  focus: string;
}

export const PROFILE = {
  name: 'Sai Mukhesh Maamidala',
  shortName: 'Sai Mukhesh',
  initials: 'SM',
  title: 'Data Engineer & Full-Stack Developer',
  currentRole: 'Associate Software Engineer @ Kushagramati Analytics',
  location: 'Bangalore, India',
  experienceYears: '2 Years',
  freelanceStatus: 'Available for Freelance & Full-Time Roles',
  summary:
    'Data Engineer and Full-Stack Developer with 2 years of experience working with Databricks, Snowflake, PySpark, AWS, Power BI, and end-to-end web applications. Available for full-time engineering roles as well as freelance data platform and full-stack development projects.',
  email: 'saimukhesh5@gmail.com',
  phone: '+91-6304313229',
  phoneHref: 'tel:+916304313229',
  linkedin: 'https://www.linkedin.com/in/sai-mukhesh-maamidala-62ba39250',
  github: 'https://github.com/sai200-coder',
  homeBrief:
    'Architecting fault-tolerant data platforms, full-stack web applications, and automated governance workflows—available for enterprise roles and freelance engagements.',
};

export const FREELANCE_SERVICES = [
  {
    code: '01 // DATA ENGINEERING',
    title: 'ETL Pipelines & Lakehouse Modernization',
    detail: 'Databricks, PySpark, Delta Lake, Snowflake, Unity Catalog migrations, and automated quality gates.',
  },
  {
    code: '02 // FULL-STACK WEB',
    title: 'End-to-End Web Applications',
    detail:
      'React, Next.js, TypeScript, Tailwind CSS, Node.js, FastAPI (Python), Spring Boot (Java), PostgreSQL, MongoDB, and Docker.',
  },
  {
    code: '03 // ANALYTICS & BI',
    title: 'Executive Dashboards & SQL Modeling',
    detail: 'Power BI, Tableau, and dbt transformation pipelines turning raw data into decision-ready KPIs.',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'big-data',
    category: 'Big Data & Lakehouse',
    shortLabel: 'Big Data',
    accent: 'coral',
    description: 'High-throughput batch, streaming, and declarative Delta Lake ingestion.',
    items: [
      'Databricks',
      'Apache Spark',
      'Delta Lake',
      'Structured Streaming',
      'Auto Loader',
      'Lakeflow Spark Declarative Pipelines',
      'Databricks UCX',
      'Databricks Labs DQX',
      'ETL / ELT',
    ],
    layers: [
      {
        label: 'Processing & Streaming',
        tools: ['Databricks', 'Apache Spark', 'Structured Streaming', 'Auto Loader'],
      },
      {
        label: 'Storage & Declarative',
        tools: ['Delta Lake', 'Lakeflow Spark Declarative Pipelines', 'ETL / ELT'],
      },
      {
        label: 'Migration & Quality',
        tools: ['Databricks UCX', 'Databricks Labs DQX'],
      },
    ],
  },
  {
    id: 'full-stack',
    category: 'Full-Stack Web Development',
    shortLabel: 'Full-Stack',
    accent: 'cyan',
    description:
      'Modern production full-stack engineering across reactive frontends, scalable API backends, databases, and cloud deployment.',
    items: [
      'React',
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'Node.js & Express',
      'Python (FastAPI)',
      'Java (Spring Boot)',
      'REST & GraphQL APIs',
      'PostgreSQL',
      'MongoDB',
      'Redis',
      'Docker & AWS',
    ],
    layers: [
      {
        label: 'Frontend UI',
        tools: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
      },
      {
        label: 'Backend & APIs',
        tools: ['Node.js & Express', 'Python (FastAPI)', 'Java (Spring Boot)', 'REST & GraphQL APIs'],
      },
      {
        label: 'Databases & Deployment',
        tools: ['PostgreSQL', 'MongoDB', 'Redis', 'Docker & AWS'],
      },
    ],
  },
  {
    id: 'programming',
    category: 'Programming & APIs',
    shortLabel: 'Programming',
    accent: 'cyan',
    description: 'Production data transformations, schema normalization, and integrations.',
    items: ['PySpark', 'Python', 'SQL', 'Java', 'Pandas', 'REST APIs', 'XML / JSON Parsing', 'YAML Configs'],
    layers: [
      {
        label: 'Core Languages',
        tools: ['Python', 'PySpark', 'SQL', 'Java'],
      },
      {
        label: 'Data Formats & APIs',
        tools: ['Pandas', 'REST APIs', 'XML / JSON Parsing', 'YAML Configs'],
      },
    ],
  },
  {
    id: 'cloud-warehousing',
    category: 'Cloud, Storage & Warehousing',
    shortLabel: 'Cloud & DB',
    accent: 'emerald',
    description: 'Multi-cloud object storage, analytical warehouses, and RDBMS ingestion.',
    items: [
      'AWS S3',
      'Amazon Redshift',
      'Azure Data Lake Storage',
      'Azure Data Factory',
      'Snowflake',
      'PostgreSQL',
      'SQL Server (JDBC)',
    ],
    layers: [
      {
        label: 'Cloud & Orchestration',
        tools: ['AWS S3', 'Amazon Redshift', 'Azure Data Lake Storage', 'Azure Data Factory'],
      },
      {
        label: 'Warehouses & RDBMS',
        tools: ['Snowflake', 'PostgreSQL', 'SQL Server (JDBC)'],
      },
    ],
  },
  {
    id: 'concepts',
    category: 'Architecture & Governance',
    shortLabel: 'Governance',
    accent: 'amber',
    description: 'Reliable curation, catalog governance, and automated quality gates.',
    items: [
      'Medallion Architecture',
      'Unity Catalog',
      'Hive Metastore Migration',
      'SCD Type 1 & Type 2',
      'Change Data Capture (CDC)',
      'Incremental Watermarking',
      'Data Quality & Quarantine',
      'ACLs & External Locations',
    ],
    layers: [
      {
        label: 'Pipeline Patterns',
        tools: [
          'Medallion Architecture',
          'SCD Type 1 & Type 2',
          'Change Data Capture (CDC)',
          'Incremental Watermarking',
        ],
      },
      {
        label: 'Catalog & Security',
        tools: [
          'Unity Catalog',
          'Hive Metastore Migration',
          'ACLs & External Locations',
          'Data Quality & Quarantine',
        ],
      },
    ],
  },
  {
    id: 'devops-bi',
    category: 'DevOps, Modeling & Analytics',
    shortLabel: 'DevOps & BI',
    accent: 'violet',
    description: 'CI/CD pipeline delivery, modular SQL modeling, and executive BI.',
    items: ['dbt', 'Azure DevOps', 'Git', 'GitHub', 'Docker', 'Jenkins', 'Power BI', 'Tableau'],
    layers: [
      {
        label: 'Engineering & CI/CD',
        tools: ['dbt', 'Azure DevOps', 'Git', 'GitHub', 'Docker', 'Jenkins'],
      },
      {
        label: 'Analytics & BI',
        tools: ['Power BI', 'Tableau'],
      },
    ],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'kushagramati-ase',
    role: 'Associate Software Engineer',
    company: 'Kushagramati Analytics',
    location: 'Bangalore, India',
    period: 'May 2025 – Present',
    current: true,
    summary:
      'Building production Databricks lakehouse pipelines, leading Hive-to-Unity Catalog governance upgrades, and delivering BI-ready curated Delta datasets.',
    highlights: [
      {
        area: 'Scalable Ingestion & Incremental ETL',
        detail:
          'Designed and developed scalable ETL pipelines in Databricks using PySpark, Auto Loader, Structured Streaming, and Delta Lake for batch and streaming data ingestion and transformation.',
        tags: ['Databricks', 'PySpark', 'Auto Loader', 'Structured Streaming', 'Delta Lake'],
      },
      {
        area: 'Watermarking & On-Prem Integration',
        detail:
          'Built incremental data pipelines using external watermarking logic and integrated on-premises SQL Server data reliably through JDBC.',
        tags: ['Watermarking', 'SQL Server', 'JDBC'],
      },
      {
        area: 'Unity Catalog Governance & UCX Migration',
        detail:
          'Contributed to migrating from Hive Metastore to Databricks Unity Catalog using Databricks UCX to inventory legacy assets, automate migration tasks, and configure account-level groups, ACLs, and external locations replacing legacy mounts.',
        tags: ['Unity Catalog', 'Databricks UCX', 'ACLs', 'External Locations'],
      },
      {
        area: 'Data Quality, BI & CI/CD',
        detail:
          'Implemented data quality validation processes for curated datasets, integrated outputs with Power BI for stakeholder KPI monitoring, and managed pipeline deployments with Azure DevOps CI/CD.',
        tags: ['Data Quality', 'Power BI', 'Azure DevOps'],
      },
    ],
  },
  {
    id: 'data-engineer-intern',
    role: 'Data Engineer Intern',
    period: 'April 2024 – October 2024',
    summary:
      'Focused on SQL-based analytics engineering with Snowflake and dbt alongside interactive KPI dashboarding in Power BI and Tableau.',
    highlights: [
      {
        area: 'Snowflake & dbt Modeling',
        detail:
          'Worked primarily with Snowflake for SQL-based data transformation and analysis, and used dbt to develop and manage modular SQL transformation models for analytics-ready datasets.',
        tags: ['Snowflake', 'dbt', 'SQL'],
      },
      {
        area: 'Business Intelligence Dashboards',
        detail:
          'Developed and maintained Power BI and Tableau dashboards, creating interactive visualizations and KPI reports to support business reporting and decision-making.',
        tags: ['Power BI', 'Tableau', 'KPI Reporting'],
      },
    ],
  },
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'tmnsa',
    badge: 'Flagship Lakehouse Project',
    title: 'TMNSA – Insurance Policy Data Platform Modernization',
    clientDomain: 'Insurance · 4 Product Lines',
    summary:
      'Production-grade insurance policy ingestion and curation platform built on Databricks Lakeflow Spark Declarative Pipelines, consolidating 29 XML-heavy source tables into 12 unified, quality-validated Delta tables.',
    metrics: [
      { label: 'Source Tables', value: '29 Raw XML' },
      { label: 'Curated Target', value: '12 Delta Tables' },
      { label: 'Product Lines', value: '4 Lines' },
      { label: 'History Tracking', value: 'SCD Type 1 & 2' },
    ],
    bullets: [
      'Designed and implemented a production-grade insurance policy data ingestion platform using Databricks Lakeflow Spark Declarative Pipelines.',
      'Developed Bronze-layer ETL pipelines to ingest XML-based policy transactions from 29 raw source tables across four insurance product lines.',
      'Engineered XML-to-JSON normalization workflows for downstream processing and analytics.',
      'Implemented Change Data Capture (CDC) pipelines using SCD Type 1 and Type 2 to consolidate source data into 12 unified Delta tables.',
      'Implemented data quality validation using Databricks Labs DQX, Unity Catalog, and YAML-based configuration overrides.',
      'Developed quarantine and error-handling mechanisms for invalid records and evolving XML schemas, backed by configurable PySpark pipelines across environments.',
    ],
    stack: [
      'Databricks',
      'Lakeflow Spark Declarative Pipelines',
      'PySpark',
      'Delta Lake',
      'Unity Catalog',
      'Databricks Labs DQX',
      'CDC / SCD Type 1 & 2',
      'XML -> JSON',
      'YAML Configs',
    ],
    architectureStages: [
      {
        stage: '01 · BRONZE INGESTION',
        title: 'Raw XML Policy Streams',
        subtitle: '29 source tables across 4 insurance product lines',
        tools: ['Lakeflow Pipelines', 'Auto Loader', 'XML Parser'],
        details: [
          'Ingests nested XML policy transaction payloads from 29 heterogeneous raw source tables.',
          'Normalizes XML payloads into structured JSON schemas resilient to evolving tags.',
        ],
      },
      {
        stage: '02 · QUALITY & QUARANTINE',
        title: 'DQX Rule Engine & Routing',
        subtitle: 'YAML-driven validation with schema-drift quarantine',
        tools: ['Databricks Labs DQX', 'YAML Overrides', 'Quarantine Tables'],
        details: [
          'Enforces declarative quality expectations configured per environment via YAML overrides.',
          'Routes malformed records and unexpected schema evolutions into dedicated quarantine tables without halting pipelines.',
        ],
      },
      {
        stage: '03 · SILVER & GOLD CDC',
        title: 'Unified Policy Lakehouse',
        subtitle: '12 consolidated Delta tables with full audit history',
        tools: ['SCD Type 1 & 2', 'Delta Lake', 'Unity Catalog'],
        details: [
          'Applies CDC merges with SCD Type 1 (current state) and SCD Type 2 (historical policy versions).',
          'Publishes reusable, Unity Catalog-governed tables ready for Power BI and actuarial analytics.',
        ],
      },
    ],
  },
  {
    id: 'medtech-uc',
    badge: 'Enterprise Governance Migration',
    title: 'Unity Catalog Migration – MedTech Project',
    clientDomain: 'MedTech · Platform Governance',
    summary:
      'End-to-end catalog and security modernization migrating legacy Hive Metastore assets and DBFS mounts to centralized Databricks Unity Catalog governance using UCX automation.',
    metrics: [
      { label: 'Automation', value: 'Databricks UCX' },
      { label: 'Access Model', value: 'Account ACLs' },
      { label: 'Storage Security', value: 'External Locations' },
      { label: 'Rollout Strategy', value: 'Phased Cutover' },
    ],
    bullets: [
      'Migrated Hive Metastore tables and views to Databricks Unity Catalog, establishing centralized metadata and fine-grained access control.',
      'Used Databricks UCX to inventory legacy assets, map dependencies, and automate catalog migration steps.',
      'Configured account-level groups, ACLs, and external locations to replace legacy mount-based access patterns.',
      'Supported phased environment cutover and end-to-end data integrity validation across workloads.',
      'Documented migration procedures, governance changes, and operational runbooks for ongoing platform operations.',
    ],
    stack: [
      'Databricks Unity Catalog',
      'Databricks UCX',
      'Hive Metastore',
      'External Locations',
      'Account-Level Groups & ACLs',
      'Delta Lake',
      'Data Governance',
    ],
    architectureStages: [
      {
        stage: '01 · DISCOVERY',
        title: 'UCX Asset Inventory',
        subtitle: 'Automated scan of legacy Hive Metastore objects',
        tools: ['Databricks UCX', 'Dependency Mapping'],
        details: [
          'Cataloged legacy tables, views, DBFS mounts, and workspace-scoped permissions.',
          'Identified upgrade blockers and prioritized workloads for phased cutover.',
        ],
      },
      {
        stage: '02 · SECURITY MODEL',
        title: 'Account-Level Governance',
        subtitle: 'Replacing workspace mounts with governed access',
        tools: ['Account Groups', 'Unity Catalog ACLs', 'External Locations'],
        details: [
          'Provisioned cloud storage credentials and external locations to eliminate brittle mount points.',
          'Applied least-privilege table and schema grants via centralized account-level groups.',
        ],
      },
      {
        stage: '03 · CUTOVER & DOCS',
        title: 'Phased Validation & Runbooks',
        subtitle: 'Zero-surprise transition with documented operations',
        tools: ['Integrity Validation', 'Operational Runbooks'],
        details: [
          'Verified row counts, schema parity, and query permissions during phased production cutover.',
          'Delivered standardized migration guides and governance playbooks for engineering teams.',
        ],
      },
    ],
    governanceComparison: {
      beforeTitle: 'Legacy Hive Metastore',
      beforeItems: [
        'Workspace-isolated metadata & fragmented permissions',
        'DBFS mount-based storage credentials shared across clusters',
        'Manual catalog tracking and inconsistent audit boundaries',
      ],
      afterTitle: 'Databricks Unity Catalog',
      afterItems: [
        'Centralized 3-level namespace (catalog.schema.table) across workspaces',
        'Storage Credentials & External Locations with fine-grained ACLs',
        'Account-level group RBAC + UCX-verified lineage & cutover parity',
      ],
    },
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'databricks-de-pro',
    name: 'Databricks Certified Data Engineer Professional',
    issuer: 'Databricks',
    tier: 'Professional',
    credentialId: '191547537',
    issued: 'Aug 15, 2026',
    expires: 'Aug 15, 2028',
    verifyUrl: 'https://credentials.databricks.com/0638ad8b-a551-4e85-95de-890ea10cc3ff#acc.sp5lwxKq',
    focus: 'Production Lakehouse architecture, advanced Spark optimization, Delta Lake CDC, CI/CD, and governance.',
  },
  {
    id: 'databricks-spark-assoc',
    name: 'Databricks Certified Associate Developer for Apache Spark',
    issuer: 'Databricks',
    tier: 'Associate',
    verifyUrl: 'https://credentials.databricks.com/147213c6-5189-443a-b0f6-d600e1919c06#acc.QtAwEiL8',
    focus: 'Spark DataFrame API, distributed execution architecture, partitioning, joins, and query tuning.',
  },
  {
    id: 'databricks-de-assoc',
    name: 'Databricks Certified Data Engineer Associate',
    issuer: 'Databricks',
    tier: 'Associate',
    credentialId: '154428016',
    issued: 'Jul 8, 2025',
    expires: 'Jul 8, 2027',
    focus: 'Databricks Lakehouse platform, Delta Live Tables / Lakeflow, ELT workflows, and Unity Catalog basics.',
  },
  {
    id: 'uc-upgrade-spec',
    name: 'UC Upgrade Delivery Specialization',
    issuer: 'Databricks Partner / Delivery',
    tier: 'Specialization',
    focus: 'Structured migration methodology from Hive Metastore to Unity Catalog using UCX and governance controls.',
  },
  {
    id: 'databricks-genai',
    name: 'Databricks Accredited Generative AI Fundamentals',
    issuer: 'Databricks Academy',
    tier: 'Accreditation',
    issued: 'Jun 9, 2025',
    expires: 'Jun 9, 2027',
    focus: 'Foundational LLM workflows, RAG concepts, and enterprise generative AI governance on the Lakehouse.',
  },
];
