import {
  CERTIFICATIONS,
  EXPERIENCE,
  FREELANCE_SERVICES,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  type TabId,
} from './portfolio';

export type ChatTopic =
  | 'general'
  | 'tmnsa'
  | 'medtech'
  | 'projects'
  | 'full-stack'
  | 'data-stack'
  | 'experience'
  | 'certifications'
  | 'freelance'
  | 'contact'
  | 'pitch';

export interface ChatAction {
  label: string;
  tab?: TabId;
  inquirySubject?: string;
  externalUrl?: string;
  copyValue?: string;
  copyLabel?: string;
}

export interface ChatResponse {
  topic: ChatTopic;
  text: string;
  actions?: ChatAction[];
}

export const INITIAL_SUGGESTIONS: string[] = [
  'Why hire Sai Mukhesh?',
  'Tell me about his Databricks projects',
  'Can he build a full-stack web app?',
  'Is he available for freelance work?',
  'Show his certifications & credentials',
];

const STOPWORDS = new Set([
  'the', 'is', 'are', 'am', 'was', 'were', 'be', 'been', 'do', 'does', 'did',
  'can', 'could', 'would', 'should', 'will', 'what', 'which', 'who', 'whom',
  'how', 'when', 'where', 'why', 'about', 'with', 'for', 'from', 'into',
  'in', 'on', 'at', 'to', 'of', 'and', 'or', 'a', 'an', 'he', 'his', 'him',
  'you', 'your', 'me', 'my', 'we', 'our', 'it', 'its', 'this', 'that',
  'tell', 'show', 'give', 'please', 'any', 'some', 'have', 'has', 'had',
  'know', 'knows', 'much', 'many', 'get', 'really', 'just', 'like', 'also',
  'say', 'think', 'need', 'want',
]);

const ALIAS_MAP: Record<string, string> = {
  py: 'python',
  ts: 'typescript',
  js: 'javascript',
  k8s: 'kubernetes',
  dlt: 'lakeflow',
  uc: 'unity catalog',
  fullstack: 'full stack',
  'full-stack': 'full stack',
  nextjs: 'next.js',
  nodejs: 'node.js',
  postgres: 'postgresql',
  powerbi: 'power bi',
  cv: 'resume',
  bio: 'profile',
  certs: 'certification',
  cert: 'certification',
  creds: 'credential',
  cred: 'credential',
  proj: 'project',
  projs: 'project',
  exp: 'experience',
  gig: 'freelance',
  gigs: 'freelance',
  webapp: 'web app',
  webapps: 'web app',
  site: 'website',
  app: 'web app',
  apps: 'web app',
  dashboard: 'power bi',
  dashboards: 'power bi',
  salary: 'rate',
  cost: 'rate',
  pricing: 'rate',
  price: 'rate',
  budget: 'rate',
  quote: 'rate',
  call: 'schedule',
  meeting: 'schedule',
  interview: 'schedule',
  tldr: 'brief',
  short: 'brief',
  briefly: 'brief',
  quickly: 'brief',
  compare: 'comparison',
  vs: 'comparison',
  versus: 'comparison',
  difference: 'comparison',
};

function pickVariant(options: string[], seed: number): string {
  return options[Math.abs(seed) % options.length];
}

function stemToken(word: string): string {
  if (word.length <= 3) return word;
  if (word.endsWith('ies') && word.length > 4) return word.slice(0, -3) + 'y';
  if (word.endsWith('ing') && word.length > 5) return word.slice(0, -3);
  if (word.endsWith('ed') && word.length > 4) return word.slice(0, -2);
  if (word.endsWith('s') && !word.endsWith('ss') && word.length > 3) return word.slice(0, -1);
  return word;
}

function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  const m = a.length;
  const n = b.length;
  if (Math.abs(m - n) > 2) return 99;

  const dp: number[] = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    let prev = dp[0];
    dp[0] = i;
    for (let j = 1; j <= n; j++) {
      const temp = dp[j];
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[j] = Math.min(dp[j] + 1, dp[j - 1] + 1, prev + cost);
      prev = temp;
    }
  }
  return dp[n];
}

function normalizeText(raw: string): { cleanText: string; tokens: string[]; stemmed: string[] } {
  const clean = raw
    .toLowerCase()
    .replace(/[^\w\s.+-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  const expanded = clean
    .split(' ')
    .map((w) => ALIAS_MAP[w] ?? w)
    .join(' ');

  const tokens = expanded
    .split(' ')
    .map((t) => t.trim())
    .filter((t) => t.length > 0 && !STOPWORDS.has(t));

  const stemmed = tokens.map(stemToken);
  return { cleanText: expanded, tokens, stemmed };
}

function fuzzyIncludes(
  normalized: { cleanText: string; tokens: string[]; stemmed: string[] },
  keyword: string
): boolean {
  if (keyword.includes(' ')) {
    return normalized.cleanText.includes(keyword);
  }
  const stemmedKw = stemToken(keyword);
  for (let i = 0; i < normalized.tokens.length; i++) {
    const tok = normalized.tokens[i];
    const st = normalized.stemmed[i];
    if (tok === keyword || st === stemmedKw) return true;
    const maxDist = keyword.length >= 6 ? 2 : keyword.length >= 4 ? 1 : 0;
    if (maxDist > 0 && (levenshtein(tok, keyword) <= maxDist || levenshtein(st, stemmedKw) <= maxDist)) {
      return true;
    }
  }
  return false;
}

const TECHNICAL_CONCEPTS: { terms: string[]; topic: ChatTopic; reply: string }[] = [
  {
    terms: ['scd', 'slowly changing'],
    topic: 'tmnsa',
    reply:
      'In the TMNSA insurance project, he used both **SCD Type 1** (overwriting current policy attributes) and **SCD Type 2** (preserving historical policy versions over time) inside CDC pipelines to consolidate 29 XML tables into 12 unified Delta tables.',
  },
  {
    terms: ['dqx', 'data quality', 'quarantine'],
    topic: 'tmnsa',
    reply:
      'For data quality in TMNSA, he implemented **Databricks Labs DQX** driven by YAML configuration overrides. Instead of letting malformed records or evolving XML schemas break the pipeline, invalid rows get isolated cleanly into quarantine tables for review.',
  },
  {
    terms: ['ucx', 'unity catalog'],
    topic: 'medtech',
    reply:
      'During the MedTech governance upgrade, he used **Databricks UCX** to inventory legacy Hive Metastore tables, views, and workspace mounts, then replaced old mount patterns with **Unity Catalog account-level groups, ACLs, and external locations**—giving centralized permissions and cleaner auditing across environments.',
  },
  {
    terms: ['lakeflow', 'declarative'],
    topic: 'tmnsa',
    reply:
      'He built the TMNSA insurance ingestion platform with **Databricks Lakeflow Spark Declarative Pipelines**, structuring Bronze XML ingestion, JSON normalization, DQX expectations, and SCD Type 1/2 Delta merges cleanly across environments.',
  },
  {
    terms: ['watermark', 'watermarking', 'jdbc', 'sql server'],
    topic: 'experience',
    reply:
      'At Kushagramati Analytics, he built incremental ingestion pipelines pulling on-premises **SQL Server** data via **JDBC** using external watermarking logic so only new or updated records are processed on each run.',
  },
  {
    terms: ['medallion', 'bronze', 'silver', 'gold'],
    topic: 'tmnsa',
    reply:
      'Across his Databricks builds, he structures Lakehouse pipelines in Medallion layers—ingesting raw XML/streaming payloads into Bronze, running DQX validation + SCD Type 1/2 CDC merges in Silver, and serving Unity Catalog-governed datasets to Power BI in Gold.',
  },
];

const TOPIC_EXPANSIONS: Record<
  ChatTopic,
  (turnCount: number, isBrief: boolean) => ChatResponse
> = {
  tmnsa: (turnCount, isBrief) => {
    const p = PROJECTS[0];
    if (isBrief) {
      return {
        topic: 'tmnsa',
        text: `In short, **TMNSA** is an insurance policy ingestion platform where Sai Mukhesh consolidated **29 XML source tables** (4 product lines) into **12 unified Delta tables** using Lakeflow Declarative Pipelines, SCD Type 1 & 2 CDC, and Labs DQX with quarantine handling.`,
        actions: [{ label: 'VIEW TMNSA ARCHITECTURE', tab: 'projects' }],
      };
    }
    const lead = pickVariant(
      [
        `In the **${p.title}** build, he designed a production policy ingestion platform using **Databricks Lakeflow Spark Declarative Pipelines**.`,
        `TMNSA was a large-scale insurance modernization project where he built a full **Lakeflow Declarative** pipeline on Databricks.`,
      ],
      turnCount
    );
    return {
      topic: 'tmnsa',
      text: `${lead}\n\nHe ingested XML transactions from **29 raw source tables** across **four product lines**, engineered XML-to-JSON normalization, and used CDC merges (**SCD Type 1 & Type 2**) to consolidate them into **12 unified Delta tables**.\n\nTo keep pipelines safe when schemas evolve or records fail validation, he paired **Databricks Labs DQX** with YAML overrides and quarantine error-handling.`,
      actions: [
        { label: 'OPEN TMNSA CASE STUDY', tab: 'projects' },
        { label: 'DISCUSS SIMILAR PIPELINE', tab: 'contact', inquirySubject: 'Freelance Project Inquiry' },
      ],
    };
  },
  medtech: (turnCount, isBrief) => {
    const p = PROJECTS[1];
    if (isBrief) {
      return {
        topic: 'medtech',
        text: `For **MedTech**, he migrated legacy Hive Metastore assets and DBFS mounts to **Databricks Unity Catalog** using **UCX**, setting up account-level groups, ACLs, external locations, and phased cutover validation.`,
        actions: [{ label: 'COMPARE BEFORE VS AFTER', tab: 'projects' }],
      };
    }
    const lead = pickVariant(
      [
        `On the **${p.title}**, the goal was moving off fragmented legacy Hive Metastore setups onto centralized governance.`,
        `For the **${p.title}**, he handled the migration from Hive Metastore to **Databricks Unity Catalog**.`,
      ],
      turnCount
    );
    return {
      topic: 'medtech',
      text: `${lead}\n\nHe ran **Databricks UCX** to inventory legacy tables, views, and mounts, configured **account-level groups, ACLs, and external locations** instead of legacy mount-based access, and supported phased cutover integrity checks and migration documentation.`,
      actions: [
        { label: 'VIEW BEFORE VS AFTER', tab: 'projects' },
        { label: 'ASK ABOUT MIGRATION HELP', tab: 'contact', inquirySubject: 'Freelance Project Inquiry' },
      ],
    };
  },
  projects: (_turnCount, isBrief) => ({
    topic: 'projects',
    text: isBrief
      ? `His two main production builds are **TMNSA** (29 XML insurance tables consolidated into 12 Delta tables with Lakeflow & DQX) and **MedTech Unity Catalog Migration** (Hive-to-UC governance via UCX).`
      : `His two featured enterprise platforms are:\n• **${PROJECTS[0].title}** — ingesting 29 XML source tables across 4 insurance lines into 12 Delta tables with Lakeflow Declarative Pipelines, SCD Type 1/2, and Labs DQX quarantine flows.\n• **${PROJECTS[1].title}** — automating Hive Metastore to Unity Catalog upgrades with UCX, account-level ACLs, and external locations.\n\nHe also shares open code on GitHub at \`@sai200-coder\`.`,
    actions: [
      { label: 'VIEW CASE STUDIES', tab: 'projects' },
      { label: 'OPEN GITHUB', externalUrl: PROFILE.github },
    ],
  }),
  'full-stack': (_turnCount, isBrief) => {
    const fs = SKILL_GROUPS.find((g) => g.id === 'full-stack');
    if (isBrief) {
      return {
        topic: 'full-stack',
        text: `On the Full-Stack side, he works with **React, Next.js, TypeScript, Tailwind CSS, Node.js, FastAPI, Spring Boot, PostgreSQL, MongoDB, Redis, and Docker**—and regularly pairs web apps with data pipelines or BI dashboards.`,
        actions: [{ label: 'START FULL-STACK PROJECT', tab: 'contact', inquirySubject: 'Full-Stack Development' }],
      };
    }
    const layers = fs?.layers.map((l) => `• **${l.label}:** ${l.tools.join(', ')}`).join('\n') ?? '';
    return {
      topic: 'full-stack',
      text: `Alongside data engineering, Sai Mukhesh builds full-stack web applications end-to-end:\n${layers}\n\nThat mix works really well if you need an internal portal, API-backed product, or analytics web app connected cleanly to real data.`,
      actions: [
        { label: 'OPEN SKILLS MATRIX', tab: 'skills' },
        { label: 'BOOK FULL-STACK PROJECT', tab: 'contact', inquirySubject: 'Full-Stack Development' },
      ],
    };
  },
  'data-stack': (_turnCount, isBrief) => ({
    topic: 'data-stack',
    text: isBrief
      ? `His core Data Engineering stack centers on **Databricks, PySpark, Delta Lake, Unity Catalog, Snowflake, dbt, AWS/Azure, SQL, and Power BI / Tableau**.`
      : `His day-to-day Data Engineering stack covers:\n• **Lakehouse & Spark:** Databricks, Apache Spark, PySpark, Delta Lake, Auto Loader, Structured Streaming, Lakeflow, UCX, and Labs DQX.\n• **Cloud & Warehousing:** AWS S3, Amazon Redshift, Azure Data Lake Storage, Azure Data Factory, Snowflake, PostgreSQL, and SQL Server (JDBC).\n• **Modeling & BI:** dbt, Azure DevOps, Docker, Jenkins, Power BI, and Tableau.`,
    actions: [{ label: 'SEARCH SKILLS MATRIX', tab: 'skills' }],
  }),
  experience: (_turnCount, isBrief) => {
    const ase = EXPERIENCE[0];
    const intern = EXPERIENCE[1];
    return {
      topic: 'experience',
      text: isBrief
        ? `He has **${PROFILE.experienceYears}** of experience—currently an **${ase.role} at ${ase.company}** (${ase.period}) working on Databricks, PySpark, and Unity Catalog, and previously a **${intern.role}** (${intern.period}) focused on Snowflake, dbt, Power BI, and Tableau.`
        : `Sai Mukhesh brings **${PROFILE.experienceYears}** of hands-on experience:\n• **${ase.role} at ${ase.company}** (${ase.period}, ${ase.location}) — building Databricks PySpark/Auto Loader/Structured Streaming pipelines, external JDBC watermarking for SQL Server, UCX migrations to Unity Catalog, Power BI dataset delivery, and Azure DevOps CI/CD.\n• **${intern.role}** (${intern.period}) — developing Snowflake SQL transformations, dbt models, and Power BI / Tableau KPI dashboards.`,
      actions: [{ label: 'VIEW EXPERIENCE TAB', tab: 'experience' }],
    };
  },
  certifications: (_turnCount, isBrief) => ({
    topic: 'certifications',
    text: isBrief
      ? `He holds 5 Databricks credentials, led by **Databricks Certified Data Engineer Professional** (ID \`191547537\`), **Associate Developer for Apache Spark**, **Data Engineer Associate** (ID \`154428016\`), **UC Upgrade Delivery Specialization**, and **Generative AI Fundamentals**.`
      : `He has **5 Databricks credentials**:\n• **Databricks Certified Data Engineer Professional** — ID \`191547537\` (Aug 2026 – Aug 2028)\n• **Databricks Certified Associate Developer for Apache Spark**\n• **Databricks Certified Data Engineer Associate** — ID \`154428016\` (Jul 2025 – Jul 2027)\n• **UC Upgrade Delivery Specialization**\n• **Databricks Accredited Generative AI Fundamentals** (Jun 2025 – Jun 2027)`,
    actions: [
      { label: 'OPEN CREDENTIALS', tab: 'certifications' },
      { label: 'VERIFY DE PRO', externalUrl: CERTIFICATIONS[0].verifyUrl },
    ],
  }),
  freelance: (_turnCount, isBrief) => ({
    topic: 'freelance',
    text: isBrief
      ? `Yes, **${PROFILE.freelanceStatus}**—covering Databricks ETL/Lakehouse builds, Full-Stack web apps, and Power BI / Snowflake analytics.`
      : `Yes, **${PROFILE.freelanceStatus}**. For freelance clients, he typically helps with:\n${FREELANCE_SERVICES.map((s) => `• **${s.title}:** ${s.detail}`).join('\n')}\n\nIf you share what you're building and your rough timeline, he can review it directly.`,
    actions: [
      { label: 'START FREELANCE INQUIRY', tab: 'contact', inquirySubject: 'Freelance Project Inquiry' },
      { label: 'COPY EMAIL', copyValue: PROFILE.email, copyLabel: 'Email' },
    ],
  }),
  contact: () => ({
    topic: 'contact',
    text: `You can reach him directly at **${PROFILE.email}** or **${PROFILE.phone}** (he's based in ${PROFILE.location}), or connect on LinkedIn and GitHub (\`@sai200-coder\`).`,
    actions: [
      { label: 'OPEN CONTACT FORM', tab: 'contact' },
      { label: 'COPY EMAIL', copyValue: PROFILE.email, copyLabel: 'Email' },
      { label: 'COPY PHONE', copyValue: PROFILE.phone, copyLabel: 'Phone' },
    ],
  }),
  pitch: (turnCount, isBrief) => {
    if (isBrief) {
      return {
        topic: 'pitch',
        text: `Sai Mukhesh combines **2 years of Data Engineering** (Databricks DE Pro, PySpark, Unity Catalog, Snowflake) with **Full-Stack Web Development** (React, Next.js, FastAPI, Spring Boot, PostgreSQL) and takes on both full-time roles and freelance projects.`,
        actions: [{ label: 'VIEW CASE STUDIES', tab: 'projects' }],
      };
    }
    const opener = pickVariant(
      [
        `What makes Sai Mukhesh stand out is that he doesn't just write isolated scripts—he owns the full path from raw messy sources to governed platforms and user-facing apps.`,
        `If you're looking for someone who bridges heavy data platforms and modern web applications, Sai Mukhesh covers both cleanly.`,
      ],
      turnCount
    );
    return {
      topic: 'pitch',
      text: `${opener}\n• **Lakehouse & Spark depth:** ${PROFILE.experienceYears} across Databricks, Lakeflow Declarative Pipelines, SCD Type 1/2 CDC, DQX data quality, and UCX Unity Catalog migrations—backed by **Data Engineer Professional** & **Spark Developer** certifications.\n• **Full-Stack & Freelance versatility:** Builds end-to-end apps with React, Next.js, TypeScript, Node.js, FastAPI, Spring Boot, and PostgreSQL, plus BI reporting in Power BI and Tableau.`,
      actions: [
        { label: 'VIEW CASE STUDIES', tab: 'projects' },
        { label: 'GET IN TOUCH', tab: 'contact', inquirySubject: 'Data Engineering Role' },
      ],
    };
  },
  general: (turnCount, isBrief) => TOPIC_EXPANSIONS.pitch(turnCount, isBrief),
};

const TOOL_CONTEXT: Record<string, string> = {
  databricks: 'used daily at Kushagramati Analytics and in both enterprise case studies (Lakeflow, PySpark, Unity Catalog, UCX, DQX).',
  pyspark: 'his primary engine for scalable ETL, XML-to-JSON normalization, and Delta Lake pipelines.',
  'unity catalog': 'led Hive-to-Unity Catalog upgrades with UCX, account-level groups, ACLs, and external locations.',
  ucx: 'used to inventory legacy Hive Metastore objects and automate catalog migration.',
  dqx: 'used with YAML configuration overrides to isolate invalid records into quarantine tables.',
  lakeflow: 'used to build declarative insurance policy pipelines consolidating 29 raw tables into 12 Delta tables.',
  snowflake: 'used extensively during his Data Engineer internship for SQL transformations and reporting datasets.',
  dbt: 'used to develop modular SQL transformation models for analytics.',
  'power bi': 'integrated with Databricks and Snowflake curated datasets for stakeholder KPI reporting.',
  tableau: 'used to design interactive business KPI dashboards.',
  react: 'his core frontend library for full-stack web apps.',
  'next.js': 'part of his full-stack React toolkit for modern web builds.',
  typescript: 'used for type-safe frontend and backend web development.',
  'node.js': 'used alongside Express in his full-stack backend toolkit.',
  fastapi: 'Python REST API framework in his full-stack web stack.',
  'spring boot': 'Java backend framework in his full-stack web stack.',
  postgresql: 'relational database across both data pipelines and full-stack applications.',
  docker: 'used for containerized development and deployment workflows.',
};

const UNLISTED_TECH_HINTS: { terms: string[]; label: string; alternative: string }[] = [
  {
    terms: ['kubernetes', 'k8s', 'helm'],
    label: 'Kubernetes',
    alternative: 'Docker, Azure DevOps, and Jenkins for containers and CI/CD, plus Databricks managed compute.',
  },
  {
    terms: ['terraform', 'pulumi', 'cloudformation'],
    label: 'Terraform',
    alternative: 'YAML-driven pipeline configs, Databricks UCX automation, and Azure DevOps CI/CD pipelines.',
  },
  {
    terms: ['gcp', 'bigquery', 'google cloud'],
    label: 'GCP / BigQuery',
    alternative: 'AWS (S3, Redshift), Azure (ADLS, Azure Data Factory, Azure DevOps), Databricks, and Snowflake.',
  },
  {
    terms: ['angular', 'vue', 'svelte'],
    label: 'Angular / Vue / Svelte',
    alternative: 'React, Next.js, TypeScript, and Tailwind CSS on the frontend.',
  },
  {
    terms: ['kafka', 'flink'],
    label: 'Kafka / Flink',
    alternative: 'Spark Structured Streaming and Databricks Auto Loader for streaming ingestion.',
  },
];

const INTENT_RULES: { topic: ChatTopic; weight: number; keywords: string[] }[] = [
  {
    topic: 'pitch',
    weight: 3,
    keywords: ['why hire', 'strength', 'stand out', 'recruiter', 'pitch', 'summary', 'profile', 'overview', 'background', 'resume', 'who'],
  },
  {
    topic: 'tmnsa',
    weight: 3,
    keywords: ['tmnsa', 'insurance', 'policy', 'xml', 'json', 'lakeflow', 'dqx', 'quarantine', 'scd', '29', '12', 'product line'],
  },
  {
    topic: 'medtech',
    weight: 3,
    keywords: ['medtech', 'unity catalog', 'ucx', 'hive', 'metastore', 'acl', 'external location', 'migration', 'cutover', 'governance'],
  },
  {
    topic: 'projects',
    weight: 2,
    keywords: ['project', 'case study', 'github', 'portfolio', 'built', 'delivered', 'platform'],
  },
  {
    topic: 'full-stack',
    weight: 3,
    keywords: ['full stack', 'web app', 'website', 'frontend', 'backend', 'ui', 'react', 'next.js', 'node.js', 'express', 'fastapi', 'spring', 'typescript', 'mongodb', 'redis', 'api'],
  },
  {
    topic: 'freelance',
    weight: 3,
    keywords: ['freelance', 'contract', 'hire', 'consult', 'available', 'availability', 'client', 'service', 'book'],
  },
  {
    topic: 'experience',
    weight: 2,
    keywords: ['experience', 'career', 'job', 'company', 'kushagramati', 'intern', 'internship', 'year', 'work history', 'role', 'associate'],
  },
  {
    topic: 'certifications',
    weight: 3,
    keywords: ['certification', 'credential', 'badge', 'verify', 'spark developer', 'associate', 'professional', 'genai', 'specialization', 'license', 'exam'],
  },
  {
    topic: 'contact',
    weight: 3,
    keywords: ['contact', 'email', 'mail', 'phone', 'number', 'mobile', 'reach', 'linkedin', 'location', 'bangalore', 'city', 'address', 'connect', 'schedule'],
  },
  {
    topic: 'data-stack',
    weight: 2,
    keywords: ['skill', 'stack', 'tech', 'technology', 'databricks', 'pyspark', 'spark', 'snowflake', 'aws', 'azure', 'dbt', 'power bi', 'tableau', 'python', 'sql', 'java', 'etl', 'elt', 'pipeline', 'streaming', 'warehouse', 'lakehouse', 'docker', 'postgresql'],
  },
];

function findDirectToolMatches(
  normalized: { cleanText: string; tokens: string[]; stemmed: string[] }
): { tool: string; category: string; context?: string }[] {
  const results: { tool: string; category: string; context?: string }[] = [];
  const seen = new Set<string>();

  for (const group of SKILL_GROUPS) {
    for (const item of group.items) {
      const normalizedItem = item.toLowerCase();
      const words = normalizedItem
        .split(/[\s/&(),]+/)
        .filter((t) => t.length >= 3 || t === 'sql' || t === 'bi' || t === 'aws');

      const matched =
        normalized.cleanText.includes(normalizedItem) ||
        words.some((word) => fuzzyIncludes(normalized, word));

      if (matched && !seen.has(item)) {
        seen.add(item);
        const contextKey = Object.keys(TOOL_CONTEXT).find(
          (k) => normalizedItem.includes(k) || k.includes(normalizedItem)
        );
        results.push({
          tool: item,
          category: group.category,
          context: contextKey ? TOOL_CONTEXT[contextKey] : undefined,
        });
      }
    }
  }
  return results;
}

export function generatePortfolioReply(
  rawQuery: string,
  lastTopic: ChatTopic = 'general',
  turnCount = 1
): ChatResponse {
  const trimmed = rawQuery.trim();
  if (!trimmed) {
    return {
      topic: 'general',
      text: `Feel free to ask anything about ${PROFILE.name}'s Data Engineering work, Full-Stack development, or freelance availability.`,
    };
  }

  const normalized = normalizeText(trimmed);
  const isBrief = /\b(brief|1 line|one line|quick|fast)\b/.test(normalized.cleanText);

  // Compliments on design / portfolio
  if (/\b(cool|nice|clean|great|love|awesome|impressive)\b/.test(rawQuery.toLowerCase()) && /\b(site|website|design|portfolio|ui)\b/.test(rawQuery.toLowerCase())) {
    return {
      topic: lastTopic,
      text: `Thanks! It's built with React, TypeScript, Vite, and Tailwind CSS—designed to keep the focus on his Data Engineering and Full-Stack work. Anything specific you'd like to look into?`,
    };
  }

  // Polite closings / thanks
  if (/^(thanks|thank you|thx|appreciate|awesome|great|cool|nice|perfect|got it|makes sense|ok|okay|bye|goodbye)\b/.test(normalized.cleanText) && normalized.tokens.length <= 3) {
    return {
      topic: lastTopic,
      text: pickVariant(
        [
          `Glad to help! Let me know if anything else comes up, or feel free to reach out to ${PROFILE.shortName} anytime.`,
          `Anytime! If you'd like to follow up directly, his Contact tab has email, phone, and a quick message draft.`,
        ],
        turnCount
      ),
    };
  }

  // Casual greetings
  if (
    /^(hi|hello|hey|yo|good morning|good afternoon|good evening|how are you|whats up|what's up)\b/.test(
      rawQuery.trim().toLowerCase()
    ) &&
    normalized.tokens.length <= 4
  ) {
    return {
      topic: 'general',
      text: pickVariant(
        [
          `Hey! Doing well—thanks for stopping by. Are you exploring **${PROFILE.name}'s** background for a Data Engineering role, a Full-Stack build, or a freelance project?`,
          `Hi there! Happy to walk you through ${PROFILE.shortName}'s work across **Databricks Data Engineering**, **Full-Stack Web Development**, or freelance inquiries. What are you looking into today?`,
        ],
        turnCount
      ),
    };
  }

  // Comparison questions ("Databricks vs Snowflake", "internship vs Kushagramati", "Data Engineer vs Full-Stack")
  if (/\bcomparison\b/.test(normalized.cleanText)) {
    if (fuzzyIncludes(normalized, 'databricks') && fuzzyIncludes(normalized, 'snowflake')) {
      return {
        topic: 'data-stack',
        text: `His **Databricks** work is his deepest production focus (2+ enterprise platforms using PySpark, Lakeflow Declarative Pipelines, Delta Lake, UCX, and DQX at Kushagramati Analytics), while **Snowflake** was his primary warehouse during his internship paired with dbt for SQL modeling and BI analytics.`,
        actions: [{ label: 'VIEW PROJECTS', tab: 'projects' }],
      };
    }
    if (fuzzyIncludes(normalized, 'intern') || fuzzyIncludes(normalized, 'kushagramati')) {
      return {
        topic: 'experience',
        text: `During his **Data Engineer Internship** (Apr–Oct 2024), the focus was analytics engineering—Snowflake SQL transformations, dbt models, and Power BI/Tableau dashboards. As an **Associate Software Engineer at Kushagramati Analytics** (May 2025–Present), he moved into full production Databricks pipelines, JDBC watermarking, Unity Catalog UCX governance migrations, and Azure DevOps CI/CD.`,
        actions: [{ label: 'OPEN EXPERIENCE TAB', tab: 'experience' }],
      };
    }
    return {
      topic: 'pitch',
      text: `His strongest core is **Data Engineering** (2 years of experience + Databricks Data Engineer Professional & Spark certifications), and he complements that with **Full-Stack Web Development** (React, Next.js, TypeScript, Node.js, FastAPI, Spring Boot, PostgreSQL) for end-to-end web products and freelance builds.`,
      actions: [{ label: 'EXPLORE SKILLS', tab: 'skills' }],
    };
  }

  // Specific technical concept explanations ("What is SCD Type 2 / UCX / DQX / Lakeflow?")
  const conceptMatch = TECHNICAL_CONCEPTS.find((c) =>
    c.terms.some((term) => fuzzyIncludes(normalized, term))
  );
  if (
    conceptMatch &&
    (/\b(what|explain|how|mean|why|use|used)\b/.test(rawQuery.toLowerCase()) ||
      normalized.tokens.length <= 3)
  ) {
    return {
      topic: conceptMatch.topic,
      text: conceptMatch.reply,
      actions: [{ label: 'SEE IN CASE STUDIES', tab: 'projects' }],
    };
  }

  // Scheduling / rates
  if (/\b(rate|schedule)\b/.test(normalized.cleanText)) {
    const isScheduling = /\bschedule\b/.test(normalized.cleanText);
    return {
      topic: isScheduling ? 'contact' : 'freelance',
      text: isScheduling
        ? `To schedule an intro call or interview, the quickest way is emailing **${PROFILE.email}** or calling **${PROFILE.phone}** with a couple of preferred slots.`
        : `Rates and timelines depend on scope—for example, a Databricks ETL/Unity Catalog migration versus a full-stack web application. Sharing a short outline at **${PROFILE.email}** or via the Contact form lets him send back a clear estimate.`,
      actions: [{ label: 'OPEN CONTACT FORM', tab: 'contact', inquirySubject: 'Freelance Project Inquiry' }],
    };
  }

  // Client build intent ("I need a website / app / pipeline")
  if (
    /\b(need|want|looking|build|create|develop)\b/.test(rawQuery.toLowerCase()) &&
    /\b(website|web app|full stack|pipeline|databricks|power bi)\b/.test(normalized.cleanText)
  ) {
    return {
      topic: 'freelance',
      text: `He definitely takes on projects like that. Depending on what you're building, he handles **Full-Stack web apps** (React, Next.js, TypeScript, FastAPI, Spring Boot, Node.js, PostgreSQL, Docker) as well as **Data Engineering & BI** (Databricks, Snowflake, dbt, Power BI).\n\nIf you share a quick brief in the Contact tab, he can get back to you on scope and timing.`,
      actions: [
        { label: 'START FREELANCE INQUIRY', tab: 'contact', inquirySubject: 'Freelance Project Inquiry' },
      ],
    };
  }

  // Follow-ups & anaphora
  if (
    /^(tell me more|more details|details|explain|elaborate|go deeper|what else|more|continue|why)\b/.test(
      normalized.cleanText
    ) ||
    (/\b(it|that|those|them)\b/.test(normalized.cleanText) && normalized.tokens.length <= 4)
  ) {
    return TOPIC_EXPANSIONS[lastTopic](turnCount, isBrief);
  }

  // Location question
  if (/\b(where|located|city|country|based)\b/.test(normalized.cleanText)) {
    return {
      topic: 'contact',
      text: `He's based in **${PROFILE.location}** and is open to both full-time engineering roles and freelance engagements.`,
      actions: [{ label: 'OPEN CONTACT TAB', tab: 'contact' }],
    };
  }

  // Education question
  if (/\b(education|degree|college|university|gpa|school|btech|b\.tech)\b/.test(normalized.cleanText)) {
    return {
      topic: 'experience',
      text: `This site focuses on his practical engineering work—his Data Engineering roles, production Lakehouse projects, Full-Stack stack, and Databricks certifications. If you'd like full academic background details for a formal application, feel free to ask him directly at **${PROFILE.email}**.`,
      actions: [{ label: 'VIEW EXPERIENCE', tab: 'experience' }],
    };
  }

  // Score candidate intents
  const scored = INTENT_RULES.map((rule) => {
    let hits = 0;
    for (const kw of rule.keywords) {
      if (fuzzyIncludes(normalized, kw)) {
        hits += kw.includes(' ') ? 1.5 : 1;
      }
    }
    return { topic: rule.topic, score: hits * rule.weight };
  })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score);

  // Unlisted technology check
  const unlistedHit = UNLISTED_TECH_HINTS.find((h) =>
    h.terms.some((term) => fuzzyIncludes(normalized, term))
  );
  if (unlistedHit && scored.every((s) => s.score < 3)) {
    return {
      topic: 'data-stack',
      text: `${unlistedHit.label} isn't listed in his current stack—on similar infrastructure he works with **${unlistedHit.alternative}**`,
      actions: [{ label: 'VIEW ALL SKILLS', tab: 'skills' }],
    };
  }

  // Direct specific skill check
  const directTools = findDirectToolMatches(normalized);
  if (
    directTools.length > 0 &&
    (/\b(know|familiar|use|using|experience|work|skill)\b/.test(rawQuery.toLowerCase()) ||
      scored.length === 0) &&
    !scored.some((s) => (s.topic === 'tmnsa' || s.topic === 'medtech') && s.score >= 3)
  ) {
    const lines = directTools
      .slice(0, 5)
      .map((m) => `• **${m.tool}** (${m.category})${m.context ? ` — ${m.context}` : ''}`)
      .join('\n');

    return {
      topic: directTools.some((t) => t.category.includes('Full-Stack')) ? 'full-stack' : 'data-stack',
      text: `Yes, he works with ${directTools.length === 1 ? `**${directTools[0].tool}**` : 'those tools'}:\n${lines}`,
      actions: [{ label: 'OPEN SKILLS MATRIX', tab: 'skills' }],
    };
  }

  // Multi-intent compound response
  if (scored.length >= 2 && scored[1].score >= 3 && scored[0].topic !== scored[1].topic) {
    const first = TOPIC_EXPANSIONS[scored[0].topic](turnCount, isBrief);
    const second = TOPIC_EXPANSIONS[scored[1].topic](turnCount, isBrief);
    const mergedActions = [...(first.actions ?? []), ...(second.actions ?? [])].filter(
      (action, idx, arr) => arr.findIndex((a) => a.label === action.label) === idx
    );

    return {
      topic: first.topic,
      text: `${first.text}\n\n${second.text}`,
      actions: mergedActions.slice(0, 2),
    };
  }

  if (scored.length > 0) {
    return TOPIC_EXPANSIONS[scored[0].topic](turnCount, isBrief);
  }

  return {
    topic: 'general',
    text: `I mostly help visitors explore Sai Mukhesh's engineering background—things like his **Databricks & PySpark platforms**, **Full-Stack Web stack**, **Databricks certifications**, or **freelance availability**. What would be most useful for you to look at?`,
    actions: [
      { label: 'EXPLORE SKILLS', tab: 'skills' },
      { label: 'GET IN TOUCH', tab: 'contact' },
    ],
  };
}
