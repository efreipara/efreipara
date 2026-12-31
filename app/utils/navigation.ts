// Pages de l'en-tête : celles qui ont un champ `header`, triées par sa valeur
export const sortHeaderLinks = <T extends { header?: number }>(pages: T[]) =>
  pages
    .filter((page) => page.header !== undefined)
    .sort((a, b) => (a.header ?? 0) - (b.header ?? 0))

// Nouvel onglet pour un lien qui quitte le site (réseau, formulaire), pas pour une page du site
export const linkTarget = (to: string) => (to.startsWith('/') ? undefined : '_blank')
