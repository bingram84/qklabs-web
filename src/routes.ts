import type { ActiveView } from './types';

export const FARM_PAGE = '/products/the-farm';
export const FEATHERS_PAGE = '/products/feathers-and-fluff';

export function resolveRoute(pathname: string, hash: string): {
  view: ActiveView;
  section?: string;
  redirect?: string;
} {
  const path = pathname.replace(/\/+$/, '') || '/';
  const anchor = hash.toLowerCase();

  if (anchor === '#contact') return { view: 'contact' };
  if (anchor === '#privacy') return { view: 'privacy' };
  if (path === '/') {
    if (anchor === '#flagship' || anchor === '#farm-management') {
      return { view: 'farm-management', redirect: FARM_PAGE };
    }
    if (anchor === '#pricing') {
      return { view: 'farm-management', section: 'pricing', redirect: `${FARM_PAGE}#pricing` };
    }
    if (anchor === '#feathers-and-fluff') {
      return { view: 'feathers-and-fluff', redirect: FEATHERS_PAGE };
    }
    return { view: 'home', section: anchor === '#philosophy' ? 'philosophy' : undefined };
  }
  if (path === FARM_PAGE) return { view: 'farm-management', section: anchor === '#pricing' ? 'pricing' : undefined };
  if (path === FEATHERS_PAGE) return { view: 'feathers-and-fluff', section: anchor === '#pricing' ? 'pricing' : undefined };
  return { view: 'home' };
}
