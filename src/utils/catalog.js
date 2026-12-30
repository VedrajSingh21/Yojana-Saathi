import { WELFARE_SOURCES } from '../data/welfareSources.js';
import { workspaceCopy } from '../data/workspaceCopy.js';
import { exportWorkspace } from './workspace.js';
import { SCHEMES_DB } from '../data/schemes.js';

export const CATALOG_LANGUAGES = ['en', 'hi', 'ta', 'te', 'bn'];
export const CATALOG_STATES = ['All States', 'Rajasthan', 'Madhya Pradesh', 'Tamil Nadu', 'Maharashtra'];

// UI labels represent browsing topics, not personal eligibility.
const categoryAliases = { Farmer: 'Agriculture', Education: 'Student' };
const normalize = value => typeof value === 'string' ? value.normalize('NFKC').trim().toLowerCase() : '';
const categoryFor = category => categoryAliases[category] || category;

export function matchesCatalogRegion(scheme, state, browseAllStates = false) {
  // A roadmap needs explicit region selection for state-specific leads.
  return scheme.type === 'Central' || (scheme.type === 'State' &&
    (scheme.state === state || (state === 'All States' && browseAllStates)));
}

export function filterCatalog({ search = '', lang = 'en', types = ['Central', 'State'], category = 'all', state = 'All States', tab = 'all' } = {}) {
  const query = normalize(search);
  const selectedCategory = categoryFor(category);
  const result = SCHEMES_DB.filter(scheme => {
    const categoryName = scheme.category.en;
    const fields = [scheme.name, WELFARE_SOURCES[scheme.id].scope, scheme.category];
    const matchesSearch = !query || fields.some(field =>
      [field[lang], field.en].some(value => normalize(value).includes(query)));
    const matchesCategory = ['all', 'recommended'].includes(category) || categoryName === selectedCategory;
    const matchesTab = tab === 'central' ? scheme.type === 'Central' :
      tab === 'state' ? scheme.type === 'State' : true;
    return matchesSearch && types.includes(scheme.type) && matchesCategory && matchesTab &&
      matchesCatalogRegion(scheme, state, true);
  });
  if (tab === 'name') result.sort((a, b) => (a.name[lang] || a.name.en).localeCompare(b.name[lang] || b.name.en, CATALOG_LANGUAGES.includes(lang) ? lang : 'en'));
  return result;
}

export function findScheme(id) {
  return SCHEMES_DB.find(scheme => scheme.id === id);
}

export function buildCatalogChecklist(scheme, lang = 'en') {
  return 'YOJANA SAATHI — UNOFFICIAL OFFLINE CATALOG DEMO\nNot an eligibility or application decision.\n' + exportWorkspace([{ id: scheme.id, checked: [] }], lang, workspaceCopy(lang));
}

const plainViews = ['home', 'planner', 'schemes', 'workspace', 'family', 'scam-shield', 'onboarding', 'form-assistant', 'partners', 'outlier', 'achievements'];

export function parseDemoRoute(hash = '') {
  const [view, id] = hash.replace(/^#/, '').split('/');
  if (view === 'detail' || view === 'form-assistant') return { view, schemeId: id || null };
  if (view === 'verify' || view === 'verify-badge') return { view, schemeId: null };
  return { view: plainViews.includes(view) ? view : 'home', schemeId: null };
}
