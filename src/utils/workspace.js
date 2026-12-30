import { WELFARE_SOURCES, SOURCE_REVIEW_DATE, MY_SCHEME_URL, translated } from '../data/welfareSources.js';
import { SCHEMES_DB } from '../data/schemes.js';
export const STORAGE_KEY = 'yojana_action_workspace_v1';
export const STEPS = ['source', 'scope', 'rules', 'documents', 'deadline', 'ready'];
export function sanitizeWorkspace(value) {
  if (!Array.isArray(value)) return [];
  const seen = new Set();
  return value.flatMap(item => {
    if (!item || typeof item.id !== 'string' || !Object.hasOwn(WELFARE_SOURCES, item.id) || seen.has(item.id)) return [];
    seen.add(item.id);
    return [{ id: item.id, checked: STEPS.filter(step => Array.isArray(item.checked) && item.checked.includes(step)) }];
  });
}
export function readWorkspace(storage) {
  try { return { items: sanitizeWorkspace(JSON.parse(storage.getItem(STORAGE_KEY) || '[]')), unavailable: false }; }
  catch { return { items: [], unavailable: true }; }
}
export function storeWorkspace(storage, items) {
  try {
    if (items.length) storage.setItem(STORAGE_KEY, JSON.stringify(sanitizeWorkspace(items)));
    else storage.removeItem(STORAGE_KEY);
    return true;
  } catch { return false; }
}
export function workspaceReducer(items, action) {
  if (action.type === 'clear') return [];
  if (!Object.hasOwn(WELFARE_SOURCES, action.id)) return items;
  if (action.type === 'remove') return items.filter(item => item.id !== action.id);
  if (action.type === 'save') return items.some(item => item.id === action.id) ? items : [...items, { id: action.id, checked: [] }];
  if (action.type === 'reset') return items.map(item => item.id === action.id ? { ...item, checked: [] } : item);
  if (action.type === 'toggle' && STEPS.includes(action.step)) return items.map(item => item.id === action.id
    ? { ...item, checked: STEPS.filter(step => step === action.step ? !item.checked.includes(step) : item.checked.includes(step)) } : item);
  return items;
}
export function exportWorkspace(items, lang, copy) {
  return [copy.title, copy.notice, copy.privacy, copy.reviewed + ': ' + SOURCE_REVIEW_DATE, copy.official, MY_SCHEME_URL, '',
    ...sanitizeWorkspace(items).flatMap(item => {
      const source = WELFARE_SOURCES[item.id];
      const name = translated(SCHEMES_DB.find(s => s.id === item.id).name, lang);
      return [name, translated(source.scope, lang), ...source.links,
        ...STEPS.map((step, i) => (item.checked.includes(step) ? '[x] ' : '[ ] ') + (step === 'scope' ? translated(source.question, lang) : copy.steps[i])), ''];
    })].join('\n');
}
