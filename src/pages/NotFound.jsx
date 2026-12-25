import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="wrap texte">
      <title>Page introuvable, Maison Lumière</title>
      <h1>Cette table n’existe pas</h1>
      <p>La page demandée est introuvable.</p>
      <Link to="/" className="btn">Retour à l’accueil</Link>
    </div>
  )
}
