import { useState } from 'react';
import { Download } from 'lucide-react';

const MENU_DATA = {
  Entrées: [
    { nom: 'Velouté de courge rôtie',      description: 'Crème de châtaigne, huile de noisette, croûtons maison',     prix: '14€' },
    { nom: 'Tartare de bœuf façon bistrot', description: "Câpres, échalote, jaune d'œuf, frites maison",               prix: '18€' },
    { nom: 'Salade de chèvre chaud',        description: 'Miel de lavande, noix, mesclun, vinaigrette balsamique',      prix: '13€' },
    { nom: 'Foie gras de canard maison',    description: 'Chutney de figues, brioche toastée',                          prix: '22€' },
  ],
  Plats: [
    { nom: 'Filet de dorade',              description: 'Risotto crémeux au citron, légumes du soleil',                prix: '28€' },
    { nom: 'Quenelle de brochet',          description: 'Sauce Nantua, riz pilaf, écrevisses',                         prix: '26€' },
    { nom: "Épaule d'agneau confite",      description: 'Semoule aux herbes, jus au thym, aubergine',                  prix: '32€' },
    { nom: "Risotto d'épeautre",           description: 'Champignons des bois, parmesan 24 mois',                      prix: '24€' },
  ],
  Desserts: [
    { nom: 'Tarte Tatin revisitée',        description: 'Pommes caramélisées, crème fraîche fermière, glace vanille', prix: '12€' },
    { nom: 'Fondant chocolat amer',        description: 'Cœur coulant, glace café, tuile cacao',                      prix: '11€' },
    { nom: 'Île flottante lyonnaise',      description: 'Crème anglaise, pralin, caramel au beurre salé',              prix: '10€' },
    { nom: 'Assiette de fromages',         description: 'Sélection de producteurs régionaux, confiture maison',        prix: '14€' },
  ],
};

const TABS = ['Entrées', 'Plats', 'Desserts'];

export default function Menu() {
  const [activeTab, setActiveTab] = useState('Plats');

  return (
    <section id="menu" className="section-pad"
      style={{ backgroundColor:'var(--color-forest)', color:'var(--color-cream)' }}>

      <div style={{ maxWidth:'900px', margin:'0 auto' }}>

        {/* Header */}
        <div style={{ textAlign:'center', marginBottom:'3rem' }}>
          <p className="label-overline" style={{
            color:'var(--color-gold)', letterSpacing:'0.3em', marginBottom:'0.75rem',
          }}>
            La Carte
          </p>
          <h2 style={{
            fontFamily:'var(--font-serif)',
            fontSize:'clamp(2.25rem, 6vw, 4rem)',
            fontWeight:400, color:'var(--color-cream)', marginBottom:'1rem',
          }}>
            Le Menu
          </h2>
          <p style={{
            fontFamily:'var(--font-sans)', fontSize:'0.9375rem',
            color:'rgba(245,240,232,0.7)', lineHeight:1.7,
            maxWidth:'480px', margin:'0 auto',
          }}>
            Une carte courte, renouvelée au fil des saisons et des arrivages de nos producteurs.
          </p>
        </div>

        {/* Tabs — menu-tabs : gap réduit ≤ 640px via index.css */}
        <div className="menu-tabs">
          {TABS.map((tab) => (
            <button key={tab} onClick={() => setActiveTab(tab)} style={{
              background:'none', border:'none',
              fontFamily:'var(--font-serif)', fontSize:'1.125rem', fontWeight:400,
              color: activeTab === tab ? 'var(--color-gold)' : 'rgba(245,240,232,0.65)',
              cursor:'pointer', paddingBottom:'0.5rem',
              borderBottom: activeTab === tab
                ? '2px solid var(--color-gold)'
                : '2px solid transparent',
              transition:'color 0.2s, border-color 0.2s',
            }}>
              {tab}
            </button>
          ))}
        </div>

        {/* Menu items — menu-grid : 2 cols → 1 col ≤ 640px via index.css */}
        <div className="menu-grid">
          {MENU_DATA[activeTab].map((item, i) => (
            <div key={item.nom} style={{
              borderBottom:'1px solid rgba(245,240,232,0.12)',
              padding:'1.5rem 0',
              paddingRight: i % 2 === 0 ? '2rem' : '0',
              paddingLeft:  i % 2 === 1 ? '2rem' : '0',
            }}>
              <div style={{
                display:'flex', justifyContent:'space-between',
                alignItems:'baseline', gap:'1rem', marginBottom:'0.3rem',
              }}>
                <p style={{
                  fontFamily:'var(--font-serif)', fontSize:'1.0625rem',
                  fontWeight:500, color:'var(--color-cream)',
                }}>
                  {item.nom}
                </p>
                <span style={{
                  fontFamily:'var(--font-serif)', fontSize:'1rem',
                  fontWeight:500, color:'var(--color-gold)', flexShrink:0,
                }}>
                  {item.prix}
                </span>
              </div>
              <p style={{
                fontFamily:'var(--font-sans)', fontSize:'0.8125rem',
                color:'rgba(245,240,232,0.6)', lineHeight:1.5, fontStyle:'italic',
              }}>
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Menu du midi — menu-midi pour padding mobile */}
        <div className="menu-midi" style={{
          border:'1px solid rgba(245,240,232,0.25)',
          padding:'1.5rem 2rem', textAlign:'center',
          margin:'3rem auto 0', maxWidth:'480px',
        }}>
          <p className="label-overline" style={{
            color:'var(--color-gold)', letterSpacing:'0.25em', marginBottom:'0.5rem',
          }}>
            Menu du midi
          </p>
          <p style={{
            fontFamily:'var(--font-serif)', fontSize:'1.25rem',
            color:'var(--color-cream)',
          }}>
            Entrée + Plat + Dessert —{' '}
            <em style={{ fontStyle:'italic', color:'var(--color-gold)' }}>32€</em>
          </p>
        </div>

        {/* Download CTA */}
        <div style={{ textAlign:'center', marginTop:'2.5rem' }}>
          <button className="btn-outline-forest"
            style={{ display:'inline-flex', alignItems:'center', gap:'0.5rem' }}
            onClick={() => alert('Le PDF sera disponible prochainement.')}>
            <Download size={14} />
            Télécharger le menu complet (PDF)
          </button>
        </div>
      </div>
    </section>
  );
}
