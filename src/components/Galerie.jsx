import { useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import salle from '../assets/g-salle.jpg'
import vin from '../assets/g-vin.jpg'
import tarte from '../assets/g-tarte.jpg'
import veloute from '../assets/g-veloute.jpg'
import produits from '../assets/g-produits.jpg'
import dressage from '../assets/g-dressage.jpg'

const PHOTOS = [
  { src: salle, alt: 'La salle aux chandelles, murs en pierre' },
  { src: tarte, alt: 'Tarte Tatin et sa glace vanille' },
  { src: veloute, alt: 'Velouté de courge rôtie' },
  { src: vin, alt: 'Verre de vin rouge et pain de campagne' },
  { src: dressage, alt: 'Le chef termine le dressage d’une assiette' },
  { src: produits, alt: 'Tomates, figues et herbes du marché' },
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
        <div className="mosaique">
          {PHOTOS.map((p, n) => (
            <button key={p.src} onClick={() => ouvrir(n)} aria-label={`Agrandir : ${p.alt}`}>
              <img src={p.src} alt="" loading="lazy" />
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
        <img src={PHOTOS[i].src} alt={PHOTOS[i].alt} />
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
