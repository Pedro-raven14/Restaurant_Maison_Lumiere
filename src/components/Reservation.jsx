import { useState } from 'react'

const HEURES = ['12:00', '12:30', '13:00', '13:30', '19:00', '19:30', '20:00', '20:30', '21:00', '21:30']
const isoLocal = (d) => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10)

export default function Reservation() {
  const [date, setDate] = useState('')
  const [recap, setRecap] = useState(null)
  const [envoye, setEnvoye] = useState(false)
  const jour = date ? new Date(`${date}T12:00`).getDay() : null
  const ferme = jour === 0 || jour === 1

  const envoyer = (e) => {
    e.preventDefault()
    if (ferme) return
    setRecap(Object.fromEntries(new FormData(e.currentTarget)))
    setEnvoye(true)
  }

  return (
    <section id="reservation" className="bloc resa">
      <div className="wrap duo">
        <div>
          <h2>Réservez <em>votre table</em></h2>
          <p>Une trentaine de couverts seulement, pour préserver l’intimité de chaque soirée. Pensez à réserver quelques jours à l’avance.</p>
          <p>Au-delà de 6 personnes, appelez-nous au <a href="tel:+33478000000">04 78 00 00 00</a>.</p>
        </div>
        {envoye ? (
          <div className="form recap" role="status">
            <h3>Merci, {recap.nom}</h3>
            <p>
              Table pour {recap.personnes}, le{' '}
              {new Date(`${recap.date}T12:00`).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })} à {recap.heure}.
            </p>
            <p className="note">Site de démonstration : aucune donnée n’a été envoyée.</p>
            <button className="btn" onClick={() => setEnvoye(false)}>Modifier ma demande</button>
          </div>
        ) : (
          <form className="form" onSubmit={envoyer}>
            <label className="plein">Date
              <input type="date" name="date" required min={isoLocal(new Date())} value={date} onChange={(e) => setDate(e.target.value)} aria-describedby="ferme" />
            </label>
            <p id="ferme" className="erreur plein" role="alert">{ferme && 'La maison est fermée le dimanche et le lundi. Choisissez un autre jour.'}</p>
            <label>Heure<select name="heure" defaultValue={recap?.heure ?? '20:00'}>{HEURES.map((h) => <option key={h}>{h}</option>)}</select></label>
            <label>Personnes<select name="personnes" defaultValue={recap?.personnes ?? '2'}>{[1, 2, 3, 4, 5, 6].map((n) => <option key={n}>{n}</option>)}</select></label>
            <label className="plein">Nom<input name="nom" required defaultValue={recap?.nom} autoComplete="name" /></label>
            <label>E-mail<input type="email" name="email" required defaultValue={recap?.email} autoComplete="email" /></label>
            <label>Téléphone<input type="tel" name="telephone" defaultValue={recap?.telephone} autoComplete="tel" /></label>
            <label className="plein">Allergies ou occasion particulière (facultatif)<textarea name="message" rows="3" defaultValue={recap?.message} /></label>
            <button className="btn plein">Réserver</button>
          </form>
        )}
      </div>
    </section>
  )
}
