/** True for the page itself and the pages below it, e.g. a detail page of a list. */
export const isPathInside = (path: string, parent: string) =>
  path === parent || path.startsWith(`${parent}/`)
