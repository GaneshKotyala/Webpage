/** The concept sites and their real routes (see reports/ROUTE_MAP.md). */
export const CONCEPTS = [
  { id: 'atelier', name: 'ATELIER 09', path: '/concepts/atelier-09' },
  { id: 'solene', name: 'Solène Table', path: '/concepts/solene-table' },
  { id: 'verdure', name: 'Verdure', path: '/concepts/verdure' },
  { id: 'kronos', name: 'KRONOS', path: '/concepts/kronos' },
  { id: 'plinth', name: 'Plinth Architects', path: '/concepts/plinth' },
] as const;

export type ConceptId = (typeof CONCEPTS)[number]['id'];

export const conceptPath = (id: string) => CONCEPTS.find((c) => c.id === id)?.path ?? '/';
