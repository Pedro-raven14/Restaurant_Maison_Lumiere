/* Les fichiers s’appellent nom-LARGEURxHAUTEUR.webp : le navigateur prend la taille qui suffit à l’écran. */
const PHOTOS = {}
for (const [chemin, url] of Object.entries(import.meta.glob('./assets/photos/*.webp', { eager: true, query: '?url', import: 'default' }))) {
  const [, nom, l, h] = chemin.match(/([^/]+)-(\d+)x(\d+)\.webp$/)
  ;(PHOTOS[nom] ??= []).push({ url, l: Number(l), h: Number(h) })
}
for (const tailles of Object.values(PHOTOS)) tailles.sort((a, b) => a.l - b.l)

export function photo(nom) {
  const tailles = PHOTOS[nom]
  return { ...tailles.at(-1), srcSet: tailles.map((t) => `${t.url} ${t.l}w`).join(', ') }
}

/* Met une photo en cache avant qu’elle soit affichée, sauf si le visiteur économise ses données. */
const demandees = new Set()
export function precharger(nom, sizes = '100vw') {
  if (demandees.has(nom) || navigator.connection?.saveData) return
  demandees.add(nom)
  const img = new Image()
  img.sizes = sizes
  img.srcset = photo(nom).srcSet
}
