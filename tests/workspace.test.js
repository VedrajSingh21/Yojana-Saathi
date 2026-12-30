import { SCHEMES_DB } from '../src/data/schemes.js';
import { WELFARE_SOURCES, SOURCE_REVIEW_DATE, translated } from '../src/data/welfareSources.js';
import { WORKSPACE_COPY, workspaceCopy } from '../src/data/workspaceCopy.js';
import { STORAGE_KEY, STEPS, sanitizeWorkspace, readWorkspace, storeWorkspace, workspaceReducer, exportWorkspace } from '../src/utils/workspace.js';
import { parseDemoRoute } from '../src/utils/catalog.js';
import { buildDemoRoadmap } from '../src/utils/demoPlanner.js';

function memoryStorage() {
  const map = new Map();
  return { getItem: key => map.get(key), setItem: (key, value) => map.set(key, value), removeItem: key => map.delete(key) };
}
const save = id => ({ type: 'save', id });
describe('Local preparation workspace', () => {
  test('only allow listed scheme IDs and fixed step IDs, strip all other input', () => {
    expect(sanitizeWorkspace([{ id: 'pm-kisan', checked: ['rules', 'rules', 'credentials'], private: 'ignored' }, { id: 'pm-kisan', checked: ['ready'] }, null, { id: '__proto__' }])).toEqual([{ id: 'pm-kisan', checked: ['rules'] }]);
    expect(sanitizeWorkspace({ id: 'pm-awas' })).toEqual([]);
  });
  test('reducer is idempotent, never creates unknown entries, toggles independent progress, resets and removes', () => {
    const a = workspaceReducer([], save('pm-kisan'));
    expect(workspaceReducer(a, save('pm-kisan'))).toBe(a);
    expect(workspaceReducer(a, save('toString'))).toBe(a);
    const b = workspaceReducer(a, save('pm-mudra'));
    const c = workspaceReducer(b, { type: 'toggle', id: 'pm-kisan', step: 'source' });
    expect(c).toEqual([{ id: 'pm-kisan', checked: ['source'] }, { id: 'pm-mudra', checked: [] }]);
    expect(workspaceReducer(c, { type: 'toggle', id: 'pm-kisan', step: 'source' })).toEqual(b);
    expect(workspaceReducer(c, { type: 'toggle', id: 'pm-kisan', step: 'secret' })).toBe(c);
    expect(workspaceReducer(c, { type: 'reset', id: 'pm-kisan' })).toEqual(b);
    expect(workspaceReducer(c, { type: 'remove', id: 'pm-kisan' })).toEqual([{ id: 'pm-mudra', checked: [] }]);
    expect(workspaceReducer(c, { type: 'clear' })).toEqual([]);
  });
  test('persistence survives a fresh read; clear deletes storage; no arbitrary fields serialized', () => {
    const storage = memoryStorage();
    expect(storeWorkspace(storage, [{ id: 'pm-kisan', checked: ['source'], note: 'private' }])).toBe(true);
    expect(readWorkspace(storage)).toEqual({ items: [{ id: 'pm-kisan', checked: ['source'] }], unavailable: false });
    expect(storage.getItem(STORAGE_KEY)).not.toContain('private');
    expect(storeWorkspace(storage, [])).toBe(true);
    expect(storage.getItem(STORAGE_KEY)).toBeUndefined();
  });
  test('corrupt, blocked storage does not crash or pretend to persist', () => {
    const storage = memoryStorage();
    storage.setItem(STORAGE_KEY, '{');
    expect(readWorkspace(storage)).toEqual({ items: [], unavailable: true });
    expect(readWorkspace(null)).toEqual({ items: [], unavailable: true });
    expect(storeWorkspace(null, [{ id: 'pm-kisan', checked: [] }])).toBe(false);
    expect(storeWorkspace(null, [])).toBe(false);
  });
  test('all seven sources and all supported languages have specific references, scope and steps', () => {
    expect(Object.keys(WELFARE_SOURCES).sort()).toEqual(SCHEMES_DB.map(s => s.id).sort());
    expect(WELFARE_SOURCES['mukhya-awas'].historical).toBe(true);
    for (const source of Object.values(WELFARE_SOURCES)) {
      for (const link of source.links) expect(new URL(link).protocol).toBe('https:');
      for (const lang of Object.keys(WORKSPACE_COPY)) {
        expect(source.scope[lang]).toBeTruthy();
        expect(source.question[lang]).toBeTruthy();
        expect(workspaceCopy(lang).steps).toHaveLength(STEPS.length);
        expect(Object.keys(workspaceCopy(lang)).sort()).toEqual(Object.keys(workspaceCopy('en')).sort());
      }
    }
    expect(WELFARE_SOURCES['pm-mudra'].scope.en).toContain('not a grant');
  });
  test('Unicode export includes exact checked states, reference URLs, dates and limitations', () => {
    for (const lang of Object.keys(WORKSPACE_COPY)) {
      const copy = workspaceCopy(lang);
      const result = exportWorkspace([{ id: 'pm-awas', checked: ['source', 'scope'] }], lang, copy);
      expect(result).toContain('[x] ' + copy.steps[0]);
      expect(result).toContain('[x] ' + translated(WELFARE_SOURCES['pm-awas'].question, lang));
      expect(result).toContain('[ ] ' + copy.steps[2]);
      expect(result).toContain(copy.notice);
      expect(result).toContain(SOURCE_REVIEW_DATE);
      expect(result).toContain(WELFARE_SOURCES['pm-awas'].links[0]);
    }
  });
  test('planner and routing reuse reference instead of outdated entitlements', () => {
    expect(parseDemoRoute('#workspace').view).toBe('workspace');
    const result = buildDemoRoadmap('mudra');
    expect(result.text).toContain(WELFARE_SOURCES['pm-mudra'].scope.en);
    expect(result.text).toContain(WELFARE_SOURCES['pm-mudra'].links[0]);
  });
});
