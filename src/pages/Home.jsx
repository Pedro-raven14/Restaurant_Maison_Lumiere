import { Link } from 'react-router-dom'
import Galerie from '../components/Galerie'
import Photo from '../components/Photo'
import Reservation from '../components/Reservation'

const CARTE = [
  ['Entrées', [
    ['Velouté de courge rôtie', 'Crème de châtaigne, huile de noisette', 14],
    ['Tartare de bœuf bistrot', 'Câpres, échalote, frites maison', 18],
    ['Chèvre chaud', 'Miel de lavande, noix, mesclun', 13],
    ['Foie gras de canard maison', 'Chutney de figues, brioche toastée', 22],
  ]],
  ['Plats', [
    ['Filet de dorade', 'Risotto crémeux au citron, légumes du soleil', 28],
    ['Quenelle de brochet', 'Sauce Nantua, riz pilaf, écrevisses', 26],
    ['Épaule d’agneau confite', 'Semoule aux herbes, jus au thym', 32],
    ['Risotto d’épeautre', 'Champignons des bois, parmesan 24 mois', 24],
  ]],
  ['Desserts', [
    ['Tarte Tatin', 'Crème fraîche fermière, glace vanille', 12],
    ['Fondant au chocolat amer', 'Cœur coulant, glace café, tuile cacao', 11],
    ['Île flottante lyonnaise', 'Crème anglaise, pralin, caramel salé', 10],
    ['Assiette de fromages', 'Producteurs de la région, confiture maison', 14],
  ]],
]

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-txt">
          <h1><span>L’art de recevoir,</span> <em>à la lyonnaise</em></h1>
          <p>Une carte courte, des produits de saison et une trentaine de couverts, sur la Presqu’île depuis 2018.</p>
          <div className="actions">
            <Link to="/#reservation" className="btn">Réserver une table</Link>
            <Link to="/#carte" className="lien">Lire la carte</Link>
          </div>
        </div>
        <Photo nom="hero" alt="Filet de poisson doré sur un risotto, à la lueur des bougies" sizes="(min-width: 861px) 80vw, 130vw" prioritaire />
      </section>

      <section id="maison" className="bloc">
        <div className="wrap maison">
          <Photo nom="chef" alt="Thomas Beaumont dans sa cuisine" sizes="(min-width: 861px) 32rem, 100vw" data-anim />
          <div>
            <h2>Une table de partage, <em>entre Rhône et Méditerranée</em></h2>
            <p>La maison est née de deux passions : les produits du terroir lyonnais et les voyages au bord de la Méditerranée. On y cuisine peu de plats, mais on les cuisine en entier, du bouillon à la glace.</p>
            <p>Les légumes viennent du marché du matin, les fromages de producteurs que l’on connaît.</p>
            <p className="signe">Thomas Beaumont<span>Chef et fondateur</span></p>
          </div>
        </div>
      </section>

      <section id="carte" className="carte">
        <div className="wrap">
          <div className="carte-tete">
            <h2>La carte</h2>
            <p>Menu du midi, entrée, plat et dessert : <strong>32 €</strong></p>
          </div>
          <div className="colonnes" data-anim>
            {CARTE.map(([titre, plats]) => (
              <div key={titre}>
                <h3>{titre}</h3>
                <ul>
                  {plats.map(([nom, desc, prix]) => (
                    <li key={nom}>
                      <p className="plat"><span>{nom}</span><span>{prix} €</span></p>
                      <p>{desc}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Galerie />
      <Reservation />

      <section id="venir" className="venir">
        <div className="wrap">
          <h2>12 rue des Lumières, <em>Lyon 2<sup>e</sup></em></h2>
          <dl>
            <div><dt>Du mardi au samedi</dt><dd>12 h à 14 h, puis 19 h à 22 h</dd></div>
            <div><dt>Dimanche et lundi</dt><dd>La maison se repose</dd></div>
            <div><dt>Téléphone</dt><dd><a href="tel:+33478000000">04 78 00 00 00</a></dd></div>
            <div><dt>E-mail</dt><dd><a href="mailto:bonjour@maisonlumiere.fr">bonjour@maisonlumiere.fr</a></dd></div>
          </dl>
        </div>
      </section>
    </>
  )
}
