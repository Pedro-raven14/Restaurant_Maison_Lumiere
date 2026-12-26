import { useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import Photo from './Photo'

const PHOTOS = [
  { nom: 'g-salle', alt: 'La salle aux chandelles, murs en pierre' },
  { nom: 'g-tarte', alt: 'Tarte Tatin et sa glace vanille' },
  { nom: 'g-veloute', alt: 'Velouté de courge rôtie' },
  { nom: 'g-vin', alt: 'Verre de vin rouge et pain de campagne' },
  { nom: 'g-dressage', alt: 'Le chef termine le dressage d’une assiette' },
  { nom: 'g-produits', alt: 'Tomates, figues et herbes du marché' },
]

export default function Galerie() {
  const dialogue = useRef(null)
  const [i, setI] = useState(0)
  const ouvrir = (n) => { setI(n); dialogue.current.showModal() }
  const aller = (pas) => setI((n) => (n + pas + PHOTOS.length) % PHOTOS.length)

  return (
    <section id="galerie" className="bloc">
      <div className="wrap">
        <h2>Instants <em>de table</em></h2>
        <div className="mosaique" data-anim>
          {PHOTOS.map((p, n) => (
            <button key={p.nom} onClick={() => ouvrir(n)} aria-label={`Agrandir : ${p.alt}`}>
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
          <button onClick={() => aller(-1)} aria-label="Photo précédente"><ChevronLeft /></button>
          <p>{PHOTOS[i].alt}</p>
          <button onClick={() => aller(1)} aria-label="Photo suivante"><ChevronRight /></button>
          <button onClick={() => dialogue.current.close()} aria-label="Fermer"><X /></button>
        </div>
      </dialog>
    </section>
  )
}
