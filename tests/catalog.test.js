import { filterCatalog, findScheme, buildCatalogChecklist, parseDemoRoute } from '../src/utils/catalog.js';
import { buildDemoRoadmap } from '../src/utils/demoPlanner.js';
import { SCHEMES_DB } from '../src/data/schemes.js';

const ids = rows => rows.map(row => row.id);

describe('Catalog browsing and explicit verification boundaries', () => {
  test('the catalog is a bounded set of unique entries with five translations', () => {
    expect(SCHEMES_DB).toHaveLength(7);
    expect(new Set(ids(SCHEMES_DB)).size).toBe(SCHEMES_DB.length);
    for (const scheme of SCHEMES_DB) {
      for (const lang of ['en', 'hi', 'ta', 'te', 'bn']) {
        expect(scheme.name[lang]).toEqual(expect.any(String));
        expect(scheme.description[lang]).toEqual(expect.any(String));
      }
      expect(new URL(scheme.official_url).protocol).toBe('https:');
    }
  });
  test('state filtering happens before visible count and grouping', () => {
    expect(ids(filterCatalog({ state: 'Rajasthan' }))).not.toContain('ladli-behna');
    expect(ids(filterCatalog({ state: 'Madhya Pradesh' }))).not.toContain('mukhya-awas');
    expect(filterCatalog({ state: 'Tamil Nadu', types: ['State'] })).toEqual([]);
    expect(filterCatalog({ state: 'Maharashtra', tab: 'state' })).toEqual([]);
    expect(filterCatalog({ state: 'All States', types: ['State'] })).toHaveLength(2);
  });
  test('Farmer and Education labels map to actual catalog category names', () => {
    expect(ids(filterCatalog({ category: 'Farmer' }))).toEqual(['pm-kisan']);
    expect(ids(filterCatalog({ category: 'Education' }))).toEqual(['scholarship']);
    expect(filterCatalog({ types: [] })).toEqual([]);
  });
  test('localized search can use translated or English scheme names', () => {
    for (const lang of ['hi', 'ta', 'te', 'bn']) {
      const entry = findScheme('pm-kisan');
      expect(ids(filterCatalog({ lang, search: entry.name[lang] }))).toContain(entry.id);
      expect(ids(filterCatalog({ lang, search: '  PM Kisan  ' }))).toContain(entry.id);
    }
  });
  test('only actual scheme classes, not fabricated deadlines or popularity, drive tabs', () => {
    expect(filterCatalog({ tab: 'central' })).toHaveLength(5);
    expect(filterCatalog({ tab: 'state' })).toHaveLength(2);
    const sorted = filterCatalog({ tab: 'name' }).map(s => s.name.en);
    expect(sorted).toEqual([...sorted].sort((a, b) => a.localeCompare(b, 'en')));
  });
  test('roadmap includes state leads only after an explicit regional selection', () => {
    expect(buildDemoRoadmap('housing', 'en', 'All States').candidateSchemeIds).toEqual(['pm-awas']);
    expect(buildDemoRoadmap('housing', 'en', 'Rajasthan').candidateSchemeIds).toContain('mukhya-awas');
    expect(buildDemoRoadmap('housing', 'en', 'Madhya Pradesh').candidateSchemeIds).not.toContain('mukhya-awas');
    expect(buildDemoRoadmap('மாணவ', 'ta').candidateSchemeIds).toContain('scholarship');
    expect(buildDemoRoadmap('రైతు', 'te').candidateSchemeIds).toContain('pm-kisan');
    expect(buildDemoRoadmap('কৃষক', 'bn').candidateSchemeIds).toContain('pm-kisan');
  });
  test('shareable scheme detail and practice links retain exact ID and invalid IDs do not resolve to an unrelated scheme', () => {
    expect(parseDemoRoute('#detail/pm-kisan')).toEqual({ view: 'detail', schemeId: 'pm-kisan' });
    expect(parseDemoRoute('#form-assistant/pm-mudra')).toEqual({ view: 'form-assistant', schemeId: 'pm-mudra' });
    expect(findScheme('unknown')).toBeUndefined();
    expect(parseDemoRoute('#unknown').view).toBe('home');
  });
  test('download is Unicode text with its non-authoritative source and no personal fields', () => {
    const scheme = findScheme('pm-kisan');
    const text = buildCatalogChecklist(scheme, 'hi');
    expect(text).toContain(scheme.name.hi);
    expect(text).toContain(scheme.official_url);
    expect(text).toContain('Not an eligibility or application decision');
    expect(text).not.toContain('Application Verified');
  });
});
