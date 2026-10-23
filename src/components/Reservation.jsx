import { useState } from 'react';
import { Calendar, Clock, Users, ArrowRight, Phone, AlarmClock } from 'lucide-react';

const HEURES = [
  '12h00','12h30','13h00','13h30',
  '19h00','19h30','20h00','20h30','21h00','21h30',
];
const PERSONNES = [
  '1 personne','2 personnes','3 personnes','4 personnes',
  '5 personnes','6 personnes','7+ personnes',
];

export default function Reservation() {
  const [form, setForm] = useState({
    date:'', heure:'', personnes:'2 personnes',
    nom:'', email:'', telephone:'', message:'',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = (e) => { e.preventDefault(); setSubmitted(true); };

  return (
    <section id="reservation" className="section-pad"
      style={{ backgroundColor:'var(--color-cream)' }}>

      {/* resa-grid : 2 cols → 1 col via index.css */}
      <div className="resa-grid" style={{ maxWidth:'1100px', margin:'0 auto' }}>

        {/* ── Left : texte ── */}
        <div>
          <p className="label-overline" style={{
            color:'var(--color-terracotta)', letterSpacing:'0.25em', marginBottom:'0.75rem',
          }}>
            Réservation
          </p>
          <h2 style={{
            fontFamily:'var(--font-serif)',
            fontSize:'clamp(2.25rem, 5vw, 3.75rem)',
            fontWeight:400, lineHeight:1.1,
            color:'var(--color-text-dark)', marginBottom:'1.5rem',
          }}>
            Réservez{' '}
            <em style={{ fontStyle:'italic', color:'var(--color-terracotta)', display:'block' }}>
              votre table
            </em>
          </h2>

          <p style={{
            fontFamily:'var(--font-sans)', fontSize:'0.9375rem',
            lineHeight:1.75, color:'var(--color-text-muted)', marginBottom:'2rem',
          }}>
            Une trentaine de couverts seulement, pour préserver l'intimité de chaque
            soirée. Nous vous recommandons de réserver quelques jours à l'avance.
          </p>

          <div style={{ width:'3rem', height:'1px',
            backgroundColor:'var(--color-gold)', marginBottom:'2rem' }} />

          <div style={{ display:'flex', flexDirection:'column', gap:'1rem' }}>
            <div style={{ display:'flex', alignItems:'flex-start', gap:'0.75rem' }}>
              <AlarmClock size={16} style={{ color:'var(--color-terracotta)', flexShrink:0, marginTop:'2px' }} />
              <div>
                <p style={{ fontFamily:'var(--font-sans)', fontSize:'0.875rem',
                  color:'var(--color-text-dark)', fontWeight:700 }}>
                  Ouvert du mardi au samedi
                </p>
                <p style={{ fontFamily:'var(--font-sans)', fontSize:'0.8125rem',
                  color:'var(--color-text-muted)' }}>
                  12h–14h &amp; 19h–22h
                </p>
              </div>
            </div>
            <div style={{ display:'flex', alignItems:'center', gap:'0.75rem' }}>
              <Phone size={16} style={{ color:'var(--color-terracotta)', flexShrink:0 }} />
              <p style={{ fontFamily:'var(--font-sans)', fontSize:'0.875rem',
                color:'var(--color-text-muted)' }}>
                Ou appelez-nous au{' '}
                <a href="tel:+33478000000" style={{
                  color:'var(--color-text-dark)', fontWeight:700, textDecoration:'none',
                }}>
                  04 78 00 00 00
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* ── Right : formulaire — resa-card ── */}
        <div className="resa-card">
          {submitted ? (
            <div style={{ textAlign:'center', padding:'2rem 0' }}>
              <p style={{ fontFamily:'var(--font-serif)', fontSize:'1.5rem',
                color:'var(--color-forest)', marginBottom:'0.75rem' }}>
                Merci pour votre réservation
              </p>
              <p style={{ fontFamily:'var(--font-sans)', fontSize:'0.9rem',
                color:'var(--color-text-muted)', lineHeight:1.7 }}>
                Nous vous contacterons dans les plus brefs délais pour confirmer votre table.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>

              {/* resa-row-top : 3 cols → 2 cols → 1 col */}
              <div className="resa-row-top">
                <div>
                  <label style={{ display:'flex', alignItems:'center',
                    gap:'0.4rem', marginBottom:'0.5rem' }}>
                    <Calendar size={12} style={{ color:'var(--color-text-muted)' }} />
                    <span className="label-overline" style={{
                      color:'var(--color-text-muted)', fontSize:'0.625rem' }}>Date</span>
                  </label>
                  <input type="date" name="date" value={form.date}
                    onChange={handleChange} required className="input-underline" />
                </div>

                <div>
                  <label style={{ display:'flex', alignItems:'center',
                    gap:'0.4rem', marginBottom:'0.5rem' }}>
                    <Clock size={12} style={{ color:'var(--color-text-muted)' }} />
                    <span className="label-overline" style={{
                      color:'var(--color-text-muted)', fontSize:'0.625rem' }}>Heure</span>
                  </label>
                  <select name="heure" value={form.heure} onChange={handleChange}
                    required className="input-underline" style={{ cursor:'pointer' }}>
                    <option value="">—</option>
                    {HEURES.map((h) => <option key={h} value={h}>{h}</option>)}
                  </select>
                </div>

                <div>
                  <label style={{ display:'flex', alignItems:'center',
                    gap:'0.4rem', marginBottom:'0.5rem' }}>
                    <Users size={12} style={{ color:'var(--color-text-muted)' }} />
                    <span className="label-overline" style={{
                      color:'var(--color-text-muted)', fontSize:'0.625rem' }}>Personnes</span>
                  </label>
                  <select name="personnes" value={form.personnes} onChange={handleChange}
                    className="input-underline" style={{ cursor:'pointer' }}>
                    {PERSONNES.map((p) => <option key={p} value={p}>{p}</option>)}
                  </select>
                </div>
              </div>

              {/* Nom */}
              <div style={{ marginBottom:'1.5rem' }}>
                <label className="label-overline" style={{
                  display:'block', color:'var(--color-text-muted)',
                  fontSize:'0.625rem', marginBottom:'0.5rem' }}>
                  Nom complet
                </label>
                <input type="text" name="nom" value={form.nom}
                  onChange={handleChange} placeholder="Prénom Nom"
                  required className="input-underline" />
              </div>

              {/* Email + Téléphone — resa-row-contact : 2 cols → 1 col */}
              <div className="resa-row-contact">
                <div>
                  <label className="label-overline" style={{
                    display:'block', color:'var(--color-text-muted)',
                    fontSize:'0.625rem', marginBottom:'0.5rem' }}>
                    Email
                  </label>
                  <input type="email" name="email" value={form.email}
                    onChange={handleChange} placeholder="vous@exemple.fr"
                    required className="input-underline" />
                </div>
                <div>
                  <label className="label-overline" style={{
                    display:'block', color:'var(--color-text-muted)',
                    fontSize:'0.625rem', marginBottom:'0.5rem' }}>
                    Téléphone
                  </label>
                  <input type="tel" name="telephone" value={form.telephone}
                    onChange={handleChange} placeholder="06 XX XX XX XX"
                    className="input-underline" />
                </div>
              </div>

              {/* Message */}
              <div style={{ marginBottom:'2rem' }}>
                <label className="label-overline" style={{
                  display:'block', color:'var(--color-text-muted)',
                  fontSize:'0.625rem', marginBottom:'0.5rem' }}>
                  Message (optionnel)
                </label>
                <textarea name="message" value={form.message} onChange={handleChange}
                  placeholder="Allergies, occasion spéciale…" rows={3}
                  className="input-underline" style={{ resize:'none' }} />
              </div>

              {/* Submit */}
              <button type="submit" className="btn-terracotta" style={{
                width:'100%', display:'flex', alignItems:'center',
                justifyContent:'center', gap:'0.5rem', padding:'1rem',
              }}>
                Confirmer ma réservation
                <ArrowRight size={14} />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
