import { describe, expect, it } from 'vitest';
import { generatePortfolioReply, INITIAL_SUGGESTIONS } from '../chatbotEngine';
import {
  CERTIFICATIONS,
  GOOGLE_FORM_CONFIG,
  isGoogleFormConfigured,
  isValidGoogleFormConfig,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from '../portfolio';

describe('portfolio data integrity', () => {
  it('exposes valid profile and Google Drive resume URL', () => {
    expect(PROFILE.name).toBe('Sai Mukhesh Maamidala');
    expect(PROFILE.resumeUrl).toMatch(/^https:\/\/drive\.google\.com\//);
    expect(PROFILE.siteUrl).toBe('https://saimaa0910.github.io/portfolio/');
    expect(PROFILE.siteRepoUrl).toBe('https://github.com/saimaa0910/portfolio');
  });

  it('contains all five case studies across both categories without confidential client names', () => {
    const ids = PROJECTS.map((p) => p.id);
    expect(ids).toEqual([
      'tmnsa',
      'kmati-accelerator',
      'datastage-migration',
      'medtech-uc',
      'portfolio-ai-platform',
    ]);

    const categories = new Set(PROJECTS.map((p) => p.category));
    expect(categories.has('data-engineering')).toBe(true);
    expect(categories.has('full-stack')).toBe(true);

    const serialized = JSON.stringify(PROJECTS).toLowerCase();
    expect(serialized).not.toContain('code orange');
    expect(serialized).not.toContain('computomic');
    expect(serialized).not.toMatch(/\bgsk\b/);
  });

  it('maintains structured metrics, stack, and stages for every project and skill group', () => {
    for (const project of PROJECTS) {
      expect(project.metrics.length).toBeGreaterThan(0);
      expect(project.stack.length).toBeGreaterThan(0);
      expect(project.architectureStages.length).toBeGreaterThanOrEqual(3);
    }

    expect(SKILL_GROUPS.length).toBeGreaterThanOrEqual(4);
    for (const group of SKILL_GROUPS) {
      expect(group.items.length).toBeGreaterThan(0);
      expect(group.layers.length).toBeGreaterThan(0);
    }
  });

  it('configures a valid Google Form formResponse endpoint and entry keys', () => {
    expect(isGoogleFormConfigured()).toBe(true);
    expect(GOOGLE_FORM_CONFIG.formActionUrl).toMatch(/\/formResponse$/);
    expect(Object.values(GOOGLE_FORM_CONFIG.entries).every((k) => /^entry\.\d+$/.test(k))).toBe(
      true
    );

    expect(
      isValidGoogleFormConfig({
        formActionUrl: 'https://evil.example.com/formResponse',
        entries: GOOGLE_FORM_CONFIG.entries,
      })
    ).toBe(false);
    expect(
      isValidGoogleFormConfig({
        formActionUrl: GOOGLE_FORM_CONFIG.formActionUrl.replace('/formResponse', '/viewform'),
        entries: GOOGLE_FORM_CONFIG.entries,
      })
    ).toBe(false);
    expect(
      isValidGoogleFormConfig({
        formActionUrl: GOOGLE_FORM_CONFIG.formActionUrl,
        entries: { ...GOOGLE_FORM_CONFIG.entries, message: 'invalid_key' },
      })
    ).toBe(false);
  });

  it('uses only strict https external URLs across profile, projects, and certifications', () => {
    const externalUrls = [
      PROFILE.linkedin,
      PROFILE.github,
      PROFILE.resumeUrl,
      PROFILE.siteUrl,
      PROFILE.siteRepoUrl,
      ...PROJECTS.flatMap((p) => [p.repoUrl, p.liveUrl]),
      ...CERTIFICATIONS.map((c) => c.verifyUrl),
    ].filter((u): u is string => Boolean(u));

    expect(externalUrls.length).toBeGreaterThan(5);
    for (const url of externalUrls) {
      expect(url.startsWith('https://')).toBe(true);
    }
  });
});

describe('generatePortfolioReply NLP engine', () => {
  it('exposes starter suggestions including Resume and migration accelerators', () => {
    expect(INITIAL_SUGGESTIONS.length).toBeGreaterThanOrEqual(4);
    expect(INITIAL_SUGGESTIONS.some((q) => /resume|cv/i.test(q))).toBe(true);
  });

  it('routes KMATI Accelerator questions accurately', () => {
    const res = generatePortfolioReply('Tell me about KMATI Accelerator Snowflake migration');
    expect(res.topic).toBe('kmati');
    expect(res.text).toMatch(/Snowflake/i);
    expect(res.text).toMatch(/kmati_reconciliation/i);
  });

  it('routes IBM DataStage migration questions accurately', () => {
    const res = generatePortfolioReply('How did he migrate IBM DataStage ETL pipelines?');
    expect(res.topic).toBe('datastage');
    expect(res.text).toMatch(/xxhash64|DataStage/i);
    expect(res.text).toMatch(/Azure DevOps/i);
  });

  it('routes TMNSA Insurance questions accurately', () => {
    const res = generatePortfolioReply('Explain the TMNSA insurance policy pipeline');
    expect(res.topic).toBe('tmnsa');
    expect(res.text).toMatch(/29/);
    expect(res.text).toMatch(/12/);

    const dqxRes = generatePortfolioReply('How does TMNSA handle DQX quality validation?');
    expect(dqxRes.topic).toBe('tmnsa');
    expect(dqxRes.text).toMatch(/DQX/i);
  });

  it('routes Unity Catalog migration questions accurately', () => {
    const res = generatePortfolioReply('Tell me about Unity Catalog migration and UCX');
    expect(res.topic).toBe('medtech');
    expect(res.text).toMatch(/Unity Catalog/i);
    expect(res.text).toMatch(/UC1a|Volumes|ACL/i);
  });

  it('returns the Google Drive Resume link for CV and Resume questions', () => {
    const res = generatePortfolioReply('Share his Resume / CV');
    expect(res.topic).toBe('resume');
    expect(res.actions?.some((a) => a.externalUrl === PROFILE.resumeUrl)).toBe(true);
  });

  it('redirects education queries cleanly to his Resume without inventing degree details', () => {
    const res = generatePortfolioReply('What college degree does he hold?');
    expect(res.topic).toBe('resume');
    expect(res.actions?.some((a) => a.externalUrl === PROFILE.resumeUrl)).toBe(true);
  });

  it('answers Full-Stack development queries and client freelance requests distinctly', () => {
    const res = generatePortfolioReply('Can he build a full-stack React and FastAPI web app?');
    expect(res.topic).toBe('full-stack');
    expect(res.text).toMatch(/React/i);
    expect(res.text).toMatch(/FastAPI/i);

    const clientRes = generatePortfolioReply('We need a full-stack website for our product');
    expect(clientRes.topic).toBe('freelance');
  });

  it('handles typos via Levenshtein fuzzy matching', () => {
    const res = generatePortfolioReply('Is he availble for frelance work on databriks?');
    expect(['freelance', 'data-stack', 'general']).toContain(res.topic);
    expect(res.topic).not.toBe('general');
  });

  it('honestly handles unlisted technologies by suggesting closest alternatives', () => {
    const res = generatePortfolioReply('Does he use Kubernetes or Helm?');
    expect(res.topic).toBe('data-stack');
    expect(res.text).toMatch(/isn't listed/i);
    expect(res.text).toMatch(/Docker/i);
  });

  it('synthesizes compound multi-intent queries and caps deduplicated actions', () => {
    const res = generatePortfolioReply(
      'What Databricks certifications does he hold and is he available for freelance work?'
    );
    expect(res.text.length).toBeGreaterThan(80);
    expect((res.actions ?? []).length).toBeLessThanOrEqual(2);
  });

  it('expands follow-ups using lastTopic without hijacking full topic questions', () => {
    const followUp = generatePortfolioReply('Tell me more', 'kmati', 2);
    expect(followUp.topic).toBe('kmati');
  });

  it('handles blank inputs and HTML-like strings safely without throwing', () => {
    const empty = generatePortfolioReply('   ');
    expect(empty.topic).toBe('general');

    const xssLike = generatePortfolioReply('<script>alert(1)</script>');
    expect(xssLike.text).not.toContain('<script>');
  });
});
