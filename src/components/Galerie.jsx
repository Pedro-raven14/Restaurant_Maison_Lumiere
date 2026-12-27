import { useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { immediat } from '../immediat'
import { precharger } from '../photos'
import Photo from './Photo'

const PHOTOS = [
  { nom: 'g-salle', alt: 'La salle aux chandelles, murs en pierre' },
  { nom: 'g-tarte', alt: 'Tarte Tatin et sa glace vanille' },
  { nom: 'g-veloute', alt: 'Velouté de courge rôtie' },
  { nom: 'g-vin', alt: 'Verre de vin rouge et pain de campagne' },
  { nom: 'g-dressage', alt: 'Le chef termine le dressage d’une assiette' },
  { nom: 'g-produits', alt: 'Tomates, figues et herbes du marché' },
]

const autour = (n, pas) => (n + pas + PHOTOS.length) % PHOTOS.length
const anticiper = (n) => precharger(PHOTOS[n].nom)

export default function Galerie() {
  const dialogue = useRef(null)
  const [i, setI] = useState(0)
  /* Les deux photos voisines se chargent d’avance : on passe de l’une à l’autre sans attendre. */
  const montrer = (n) => { setI(n); anticiper(autour(n, 1)); anticiper(autour(n, -1)) }
  const ouvrir = (n) => { montrer(n); dialogue.current.showModal() }
  const aller = (pas) => montrer(autour(i, pas))

  return (
    <section id="galerie" className="bloc">
      <div className="wrap">
        <h2>Instants <em>de table</em></h2>
        <div className="mosaique" data-anim>
          {PHOTOS.map((p, n) => (
            <button key={p.nom} onPointerEnter={() => anticiper(n)} onFocus={() => anticiper(n)} onClick={() => ouvrir(n)} aria-label={`Agrandir : ${p.alt}`}>
              <Photo nom={p.nom} alt="" sizes="(min-width: 861px) 42vw, 60vw" />
              <span className="legende" aria-hidden="true">{p.alt}</span>
            </button>
          ))}
        </div>
      </div>
      <dialog
        ref={dialogue}
        className="visionneuse"
        aria-label="Galerie photo"
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        onKeyDown={(e) => { if (e.key === 'ArrowRight') aller(1); if (e.key === 'ArrowLeft') aller(-1) }}
      >
        <Photo key={i} nom={PHOTOS[i].nom} alt={PHOTOS[i].alt} />
        <div className="visionneuse-bas">
          <button {...immediat(() => aller(-1))} aria-label="Photo précédente"><ChevronLeft /></button>
          <p>{PHOTOS[i].alt}</p>
          <button {...immediat(() => aller(1))} aria-label="Photo suivante"><ChevronRight /></button>
          <button onClick={() => dialogue.current.close()} aria-label="Fermer"><X /></button>
        </div>
      </dialog>
    </section>
  )
}
