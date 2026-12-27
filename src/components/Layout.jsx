import { useState } from 'react'
import { Link, Outlet, ScrollRestoration, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { immediat } from '../immediat'
import { useApparition } from '../useApparition'

const LIENS = [
  ['/#maison', 'La maison'],
  ['/#carte', 'La carte'],
  ['/#galerie', 'Galerie'],
  ['/#venir', 'Venir'],
]

export default function Layout() {
  useApparition(useLocation().pathname)
  const [ouvert, setOuvert] = useState(false)
  const fermer = () => setOuvert(false)
  return (
    <>
      <ScrollRestoration />
      <a className="skip" href="#contenu">Aller au contenu</a>
      <header className="header">
        <div className="wrap header-in">
          <Link to="/" className="logo" onClick={fermer}>Maison <em>Lumière</em></Link>
          <button className="burger" aria-expanded={ouvert} aria-controls="nav" aria-label={ouvert ? 'Fermer le menu' : 'Ouvrir le menu'} {...immediat(() => setOuvert((o) => !o))}>
            {ouvert ? <X /> : <Menu />}
          </button>
          <nav id="nav" className={ouvert ? 'nav open' : 'nav'}>
            {LIENS.map(([to, l]) => <Link key={to} to={to} onClick={fermer}>{l}</Link>)}
            <Link to="/#reservation" className="btn" onClick={fermer}>Réserver</Link>
          </nav>
        </div>
      </header>
      <main id="contenu"><Outlet /></main>
      <footer className="footer">
        <div className="wrap">
          <p className="logo">Maison <em>Lumière</em></p>
          <span>Site fictif, réalisé pour un portfolio. Le restaurant, les personnes, les prix et les coordonnées sont inventés.</span>
          <Link to="/mentions-legales">Mentions légales</Link>
          <a href="https://pedro-akpaoka.vercel.app">Voir le portfolio</a>
        </div>
      </footer>
    </>
  )
}
