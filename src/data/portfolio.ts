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

export type ProjectCategory = 'data-engineering' | 'full-stack';

export interface ProjectCaseStudy {
  id: string;
  category: ProjectCategory;
  badge: string;
  title: string;
  clientDomain: string;
  summary: string;
  repoUrl?: string;
  liveUrl?: string;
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
  resumeUrl: 'https://drive.google.com/file/d/1L7xL59tFaSF2ZFQNB8axcEUyN-JXbhQP/view?usp=sharing',
  siteUrl: 'https://saimaa0910.github.io/portfolio/',
  siteRepoUrl: 'https://github.com/saimaa0910/portfolio',
  homeBrief:
    'Architecting fault-tolerant data platforms, full-stack web applications, and automated governance workflows—available for enterprise roles and freelance engagements.',
};

/**
 * Google Form direct submission configuration for Contact inquiries.
 * Run scripts/create-contact-google-form.gs in Google Apps Script (script.google.com)
 * to generate your Form and copy its formResponse URL + entry IDs here.
 */
export const GOOGLE_FORM_CONFIG = {
  formActionUrl:
    import.meta.env.VITE_GOOGLE_FORM_URL ||
    'https://docs.google.com/forms/d/e/1FAIpQLSdK02F2tEvT9Psh8Iy02gm0xY03atoUf_bQQJnbox2xUoH49Q/formResponse',
  entries: {
    name: import.meta.env.VITE_GOOGLE_FORM_ENTRY_NAME || 'entry.740602017',
    email: import.meta.env.VITE_GOOGLE_FORM_ENTRY_EMAIL || 'entry.748075175',
    subject: import.meta.env.VITE_GOOGLE_FORM_ENTRY_SUBJECT || 'entry.1608141127',
    message: import.meta.env.VITE_GOOGLE_FORM_ENTRY_MESSAGE || 'entry.661386218',
  },
};

const GOOGLE_FORM_URL_PATTERN =
  /^https:\/\/docs\.google\.com\/forms\/d\/e\/[A-Za-z0-9_-]+\/formResponse$/;
const GOOGLE_FORM_ENTRY_PATTERN = /^entry\.\d+$/;

export const isValidGoogleFormConfig = (config: typeof GOOGLE_FORM_CONFIG): boolean =>
  GOOGLE_FORM_URL_PATTERN.test(config.formActionUrl) &&
  GOOGLE_FORM_ENTRY_PATTERN.test(config.entries.name) &&
  GOOGLE_FORM_ENTRY_PATTERN.test(config.entries.email) &&
  GOOGLE_FORM_ENTRY_PATTERN.test(config.entries.subject) &&
  GOOGLE_FORM_ENTRY_PATTERN.test(config.entries.message);

export const isGoogleFormConfigured = (): boolean => isValidGoogleFormConfig(GOOGLE_FORM_CONFIG);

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
      'Building production Databricks lakehouse pipelines, leading Hive-to-Unity Catalog governance upgrades, developing migration accelerators, and delivering BI-ready curated Delta datasets.',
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
    category: 'data-engineering',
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
    id: 'kmati-accelerator',
    category: 'data-engineering',
    badge: 'Migration Framework',
    title: 'KMATI Accelerator – Snowflake to Databricks Migration',
    clientDomain: 'Lakehouse Modernization · Framework',
    summary:
      'Unified YAML-driven SQL modernization framework automating Snowflake-to-Databricks extraction, complexity analysis, rule + LLM SQL/stored-procedure conversion, notebook deployment, and PySpark reconciliation.',
    metrics: [
      { label: 'Workflow', value: '6 Automated Stages' },
      { label: 'Transpiler', value: 'Rule + LLM SQL' },
      { label: 'Reconciliation', value: 'PySpark Package' },
      { label: 'Config', value: 'YAML-Driven' },
    ],
    bullets: [
      'Built unified YAML-driven extraction and analysis flows covering Snowflake DDL, DML, views, UDFs, and SQL/JavaScript stored procedures.',
      'Combined deterministic rule-based SQL dialect translation (e.g., NUMBER/VARCHAR mapping to Delta) with configurable LLM-assisted conversion for complex procedural logic.',
      'Generated Databricks-compatible notebooks with USE CATALOG / USE SCHEMA headers and automated workspace upload and job creation.',
      'Implemented the kmati_reconciliation PySpark package using Databricks Secret Scopes, Snowflake Spark Connector, and Unity Catalog.',
      'Validated migrated Delta targets across schema_validation, row_recon, and NULL-safe hash data_quality checks persisted into Unity Catalog Delta tables.',
    ],
    stack: [
      'Snowflake',
      'Databricks',
      'PySpark',
      'Unity Catalog',
      'Lakebridge / LLM Transpiler',
      'Databricks CLI',
      'Snowflake Spark Connector',
      'YAML Configs',
      'Python',
    ],
    architectureStages: [
      {
        stage: '01 · EXTRACT & ANALYZE',
        title: 'Inventory & Complexity Scoring',
        subtitle: 'DDL, UDFs, SQL/JS stored procedures & Excel reports',
        tools: ['Extractor', 'Analyzer', 'config.yaml'],
        details: [
          'Extracts table DDLs, view definitions, user-defined functions, stored procedures, and INSERT payloads.',
          'Scans artifacts to classify complexity, non-portable syntax, and LLM conversion candidates.',
        ],
      },
      {
        stage: '02 · CONVERT & DEPLOY',
        title: 'Hybrid Rule + LLM Transpilation',
        subtitle: 'Databricks SQL & Python notebook generation',
        tools: ['Rule Converter', 'LLM Transpiler', 'Databricks CLI'],
        details: [
          'Maps Snowflake SQL constructs to Spark SQL / Delta formats and converts complex procedural logic via configurable prompts.',
          'Generates structured notebooks with catalog/schema context and deploys Databricks jobs automatically.',
        ],
      },
      {
        stage: '03 · RECONCILIATION',
        title: 'kmati_reconciliation Validation',
        subtitle: 'Schema, row-count & NULL-safe hash data quality',
        tools: ['PySpark', 'Secret Scopes', 'Unity Catalog Delta'],
        details: [
          'Compares Snowflake and Databricks Delta tables on column types/nullability, row counts, and full-outer hash equality.',
          'Persists auditable validation logs into Unity Catalog Delta reconciliation tables.',
        ],
      },
    ],
  },
  {
    id: 'datastage-migration',
    category: 'data-engineering',
    badge: 'ETL Modernization',
    title: 'IBM DataStage to Databricks Migration & Validation',
    clientDomain: 'Finance · Enterprise ETL',
    summary:
      'Migrated legacy IBM DataStage SQL workflows and job sequences into modular Spark SQL files with Python driver orchestration, threshold-based xxhash64 validation, and Azure DevOps CI/CD deployment.',
    metrics: [
      { label: 'Orchestration', value: 'Python + Widgets' },
      { label: 'Checksum Engine', value: 'xxhash64 Diff' },
      { label: 'CI/CD Pipeline', value: 'Azure DevOps + DABs' },
      { label: 'Recovery', value: 'Delta Time Travel' },
    ],
    bullets: [
      'Converted DataStage SQL transformations and job sequences into modular step-by-step Spark SQL files orchestrated by parameterized Python driver scripts.',
      'Standardized dialect conversions (NVL -> COALESCE, DECODE -> CASE WHEN, SYSDATE -> current_date(), ROWNUM/TOP, explicit CASTs, and MERGE upserts).',
      'Engineered a YAML-configured validation framework comparing row counts, schemas, duplicate keys (0 allowed), null counts, numeric sums (0.01% threshold), and xxhash64 row checksums with PASS/WARN/FAIL gates.',
      'Automated Dev, Test, and Production promotion via Databricks Asset Bundles (databricks.yml) and Azure DevOps pipelines with sqlfluff linting, pytest unit tests, Key Vault secrets, and Delta time-travel rollback.',
    ],
    stack: [
      'IBM DataStage',
      'Spark SQL',
      'Databricks',
      'PySpark',
      'Databricks Asset Bundles',
      'Azure DevOps',
      'sqlfluff',
      'pytest',
      'Unity Catalog',
    ],
    architectureStages: [
      {
        stage: '01 · SQL CONVERSION',
        title: 'Modular Spark SQL & Drivers',
        subtitle: 'Replacing DataStage sequences with versioned .sql steps',
        tools: ['Spark SQL', 'Python Driver', 'dbutils.widgets'],
        details: [
          'Breaks legacy sequences into parameterized stage, transform, and MERGE load SQL files.',
          'Logs every step execution duration and failure state into a centralized run_log Delta table.',
        ],
      },
      {
        stage: '02 · TEST FRAMEWORK',
        title: 'Threshold & xxhash64 Validation',
        subtitle: 'PASS / WARN / FAIL promotion gates',
        tools: ['xxhash64', 'YAML Thresholds', 'Baseline Snapshots'],
        details: [
          'Verifies row counts, strict schema parity, zero duplicate business keys, and 0.01% numeric aggregate tolerance.',
          'Executes full-outer xxhash64 row checksum comparisons excluding audit timestamps before sign-off.',
        ],
      },
      {
        stage: '03 · CI/CD RELEASE',
        title: 'Azure DevOps & DABs Promotion',
        subtitle: 'Linted, tested & reversible across Dev/Test/Prod',
        tools: ['databricks.yml', 'Azure DevOps', 'sqlfluff / pytest'],
        details: [
          'Runs sqlfluff Spark SQL linting and pytest framework checks on feature branch PRs.',
          'Promotes identical immutable bundle artifacts through Dev, Test, and approval-gated Prod with Delta rollback.',
        ],
      },
    ],
  },
  {
    id: 'medtech-uc',
    category: 'data-engineering',
    badge: 'Enterprise Governance Playbook',
    title: 'Unity Catalog Migration – Healthcare & MedTech',
    clientDomain: 'Healthcare & MedTech · Governance',
    summary:
      'Modular 4-phase enterprise migration moving Hive Metastore tables, views, DBFS mounts, notebooks, and job clusters into centralized Databricks Unity Catalog governance using UCX and Databricks Asset Bundles.',
    metrics: [
      { label: 'Automation', value: '4-Module UCX' },
      { label: 'Access Model', value: 'Account ACLs & SPNs' },
      { label: 'Code Updates', value: '3-Level Namespace' },
      { label: 'Rollout Strategy', value: 'Phased Cutover' },
    ],
    bullets: [
      'Executed Module 1 workspace assessment using Databricks UCX and automated discovery scripts (UC1a–UC1e) to inventory HMS schemas, mounts, init scripts, and non-UC clusters.',
      'Migrated tables, views, and table ACLs (Module 2: UC2a–UC2d) using CTAS, external DDL, SYNC TABLE, and SHOW GRANTS -> GRANT conversions while configuring account-level groups and external locations.',
      'Automated notebook/repo scanning and 3-level namespace updates (database.table -> catalog.schema.table) plus mount-to-Volume migrations across Python and SQL workflows (Module 3).',
      'Upgraded workflow job clusters (DBR 13.3+ / UC security modes) and external Azure Data Factory & Power BI three-tier integrations with phased cutover validation and rollback runbooks (Module 4).',
    ],
    stack: [
      'Databricks Unity Catalog',
      'Databricks UCX',
      'Databricks Asset Bundles',
      'Hive Metastore',
      'External Locations & Volumes',
      'Account Groups & ACLs',
      'Azure Data Factory',
      'Power BI',
    ],
    architectureStages: [
      {
        stage: '01 · MODULE 1: ASSESS',
        title: 'UCX Discovery & Mapping',
        subtitle: 'Inventorying schemas, mounts & cluster compatibility',
        tools: ['Databricks UCX', 'workspace_mapping.csv', 'UC1a–UC1e'],
        details: [
          'Cataloged legacy tables, views, DBFS init scripts, external locations, and overlapping schema paths.',
          'Mapped target 3-level catalog/schema definitions and Service Principal ownership before cutover.',
        ],
      },
      {
        stage: '02 · MODULE 2: DATA & ACLS',
        title: 'Tables, Views & TACL Migration',
        subtitle: 'CTAS, SYNC TABLE & account-level permissions',
        tools: ['UC2a–UC2d', 'Account ACLs', 'External Locations'],
        details: [
          'Migrated DBFS/ADLS tables and inter-dependent views while translating Hive GRANTS to Unity Catalog ACLs.',
          'Ran object and row reconciliation checks prior to production cutover.',
        ],
      },
      {
        stage: '03 · MODULES 3–4: CODE & JOBS',
        title: '3-Tier Code, Clusters & BI Cutover',
        subtitle: 'Automated repo updates & ADF/Power BI integration',
        tools: ['UC3a–UC3d', 'UC4a–UC4e', 'Power BI / ADF'],
        details: [
          'Converted 2-level table references and DBFS mounts to 3-level namespaces and Unity Catalog Volumes.',
          'Upgraded job clusters to UC-compatible runtimes and updated Power BI & Azure Data Factory queries.',
        ],
      },
    ],
    governanceComparison: {
      beforeTitle: 'Legacy Hive Metastore',
      beforeItems: [
        'Workspace-isolated 2-level metadata & fragmented permissions',
        'DBFS mount-based storage credentials and legacy init scripts',
        'Manual catalog tracking and inconsistent audit boundaries',
      ],
      afterTitle: 'Databricks Unity Catalog',
      afterItems: [
        'Centralized 3-level namespace (catalog.schema.table) & UC Volumes',
        'Storage Credentials & External Locations with Service Principal RBAC',
        'Account-level group ACLs, lineage tracking & UCX-verified cutover parity',
      ],
    },
  },
  {
    id: 'portfolio-ai-platform',
    category: 'full-stack',
    badge: 'Full-Stack Web & NLP',
    title: 'Developer Portfolio Platform & Client-Side NLP Assistant',
    clientDomain: 'Full-Stack Web · React + TypeScript',
    summary:
      'High-contrast Light/Dark portfolio web application engineered with React 19, TypeScript, Tailwind CSS v4, custom client-side NLP assistant (fuzzy matching, stemming, word-streaming UI), Google Forms integration, and GitHub Actions CI/CD.',
    repoUrl: 'https://github.com/saimaa0910/portfolio',
    liveUrl: 'https://saimaa0910.github.io/portfolio/',
    metrics: [
      { label: 'Frontend', value: 'React 19 + TS' },
      { label: 'Styling', value: 'Tailwind CSS v4' },
      { label: 'AI Engine', value: 'Client NLP + Stream' },
      { label: 'Deployment', value: 'GitHub Pages CI' },
    ],
    bullets: [
      'Architected a modular SPA with React 19, strict TypeScript, hash-synchronized tab routing, Light/Dark theme persistence, scroll parallax, and IntersectionObserver scene choreography.',
      'Built a zero-dependency client-side NLP assistant featuring stopword removal, alias expansion, suffix stemming, Levenshtein typo tolerance, multi-intent synthesis, and AST-safe word-by-word streaming.',
      'Implemented searchable/filterable skill ledgers, interactive project stage diagrams, Google Forms POST inquiry storage with mailto fallback, and Vitest + ESLint + GitHub Actions Pages CI/CD.',
    ],
    stack: [
      'React 19',
      'TypeScript',
      'Tailwind CSS v4',
      'Vite',
      'Client-Side NLP',
      'Google Forms Integration',
      'Vitest',
      'GitHub Actions',
    ],
    architectureStages: [
      {
        stage: '01 · UI SYSTEM',
        title: 'Responsive Light/Dark Design',
        subtitle: 'React 19 + TypeScript + Tailwind v4',
        tools: ['React 19', 'TypeScript', 'Tailwind CSS v4'],
        details: [
          'Implements hash-routed tabs, dynamic document titles, scroll-triggered reveals, and accessible focus rings.',
          'Supports dynamic subpath asset resolution for both root domains and GitHub Pages (/portfolio/).',
        ],
      },
      {
        stage: '02 · NLP ENGINE',
        title: 'Client-Side Conversational AI',
        subtitle: 'Fuzzy matching, stemming & AST token streaming',
        tools: ['Levenshtein Fuzzy', 'Multi-Intent Scoring', 'AST Streamer'],
        details: [
          'Tokenizes natural questions, handles typos/synonyms, tracks topic context, and verifies listed vs unlisted skills.',
          'Streams formatted bold/code spans cleanly word-by-word with interactive navigation actions.',
        ],
      },
      {
        stage: '03 · DELIVERY & CI',
        title: 'Google Forms & Automated Pages CI',
        subtitle: 'Zero-server deployment with automated checks',
        tools: ['Google Forms POST', 'Vitest / ESLint', 'GitHub Actions'],
        details: [
          'Stores Contact tab submissions directly into Google Forms with instant email/clipboard fallback.',
          'Runs ESLint, TypeScript checks, and Vitest unit tests automatically before deploying to GitHub Pages.',
        ],
      },
    ],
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
