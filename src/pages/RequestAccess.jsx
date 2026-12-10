import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, MessageCircle, Store } from 'lucide-react';
import './RequestAccess.css';

const adminWhatsApp = '2250797629193';

const planOptions = [
  { value: 'hebdo', label: 'Hebdomadaire — 3 000 F/semaine' },
  { value: 'mensuel', label: 'Mensuel — 8 000 F/mois' },
  { value: 'annuel', label: 'Annuel — 80 000 F/an' },
];

export default function RequestAccess() {
  const [searchParams] = useSearchParams();
  const requestedPlan = searchParams.get('plan');
  const [formData, setFormData] = useState({
    lastName: '',
    firstName: '',
    shopName: '',
    plan: planOptions.some((plan) => plan.value === requestedPlan) ? requestedPlan : '',
    whatsapp: '',
  });
  const [submittedUrl, setSubmittedUrl] = useState('');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  function updateField(event) {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const selectedPlan = planOptions.find((plan) => plan.value === formData.plan);
    if (!selectedPlan) return;

    const message = [
      'Bonjour, je souhaite avoir accès à ViewY.',
      '',
      `Nom : ${formData.lastName.trim()}`,
      `Prénom : ${formData.firstName.trim()}`,
      `Boutique : ${formData.shopName.trim()}`,
      `Abonnement : ${selectedPlan.label}`,
      `Mon WhatsApp : ${formData.whatsapp.trim()}`,
    ].join('\n');
    const whatsappUrl = `https://wa.me/${adminWhatsApp}?text=${encodeURIComponent(message)}`;

    setSubmittedUrl(whatsappUrl);
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  }

  return (
    <main className="request-access">
      <header className="request-access-header">
        <Link className="request-access-brand" to="/" aria-label="Retour à l’accueil ViewY">
          <img src="/viewy-logo.png" alt="" />
          <span>ViewY</span>
        </Link>
        <Link className="request-access-back" to="/">
          <ArrowLeft size={16} aria-hidden="true" /> Retour à l’accueil
        </Link>
      </header>

      <div className="request-access-layout">
        <aside className="request-access-aside">
          <span className="request-access-kicker">VOTRE COMMERCE, MIEUX SUIVI</span>
          <h1>Un accès ViewY adapté à votre boutique.</h1>
          <p>Quelques informations suffisent. Votre demande sera transmise directement à l’administration sur WhatsApp.</p>
          <div className="request-access-aside-bottom"><Store size={20} /><span>Conçu pour les commerçants de Côte d’Ivoire</span></div>
        </aside>

        <section className="request-access-form-panel" aria-labelledby="request-access-title">
          {!submittedUrl ? (
            <>
              <div className="request-access-form-heading">
                <span className="request-access-step">DEMANDE D’ACCÈS / 01</span>
                <h2 id="request-access-title">Parlez-nous de votre activité.</h2>
                <p>Les champs marqués d’un astérisque sont requis.</p>
              </div>
              <form className="request-access-form" onSubmit={handleSubmit}>
                <div className="request-access-field-row">
                  <div className="request-access-field">
                    <label htmlFor="lastName">Nom <span aria-hidden="true">*</span></label>
                    <input id="lastName" name="lastName" type="text" autoComplete="family-name" value={formData.lastName} onChange={updateField} required />
                  </div>
                  <div className="request-access-field">
                    <label htmlFor="firstName">Prénom <span aria-hidden="true">*</span></label>
                    <input id="firstName" name="firstName" type="text" autoComplete="given-name" value={formData.firstName} onChange={updateField} required />
                  </div>
                </div>

                <div className="request-access-field">
                  <label htmlFor="shopName">Nom de la boutique <span aria-hidden="true">*</span></label>
                  <input id="shopName" name="shopName" type="text" autoComplete="organization" value={formData.shopName} onChange={updateField} required />
                </div>

                <div className="request-access-field">
                  <label htmlFor="plan">Abonnement choisi <span aria-hidden="true">*</span></label>
                  <select id="plan" name="plan" value={formData.plan} onChange={updateField} required>
                    <option value="" disabled>Choisir une formule</option>
                    {planOptions.map((plan) => <option value={plan.value} key={plan.value}>{plan.label}</option>)}
                  </select>
                </div>

                <div className="request-access-field">
                  <label htmlFor="whatsapp">Votre numéro WhatsApp <span aria-hidden="true">*</span></label>
                  <input id="whatsapp" name="whatsapp" type="tel" autoComplete="tel" inputMode="tel" placeholder="+225 07 XX XX XX XX" value={formData.whatsapp} onChange={updateField} required />
                </div>

                <button className="btn btn-primary request-access-submit" type="submit">
                  Envoyer ma demande sur WhatsApp <MessageCircle size={18} aria-hidden="true" />
                </button>
                <p className="request-access-privacy">Votre demande s’ouvre dans WhatsApp. Aucun compte n’est créé automatiquement.</p>
              </form>
            </>
          ) : (
            <div className="request-access-success" role="status" aria-live="polite">
              <span className="request-access-success-icon"><Check size={28} aria-hidden="true" /></span>
              <span className="request-access-step">DEMANDE PRÉPARÉE</span>
              <h2 id="request-access-title">Votre demande est prête dans WhatsApp.</h2>
              <p>Envoyez le message prérempli pour que l’administration puisse vous répondre et activer votre compte.</p>
              <a className="btn btn-primary request-access-submit" href={submittedUrl} target="_blank" rel="noreferrer">
                Ouvrir WhatsApp <ArrowRight size={17} aria-hidden="true" />
              </a>
              <Link className="request-access-home-link" to="/">Retour à l’accueil</Link>
            </div>
          )}
        </section>
      </div>
      <footer className="request-access-footer">© 2025 ViewY <span /> Assistance : <a href="https://wa.me/2250797629193" target="_blank" rel="noreferrer">+225 07 97 62 91 93</a></footer>
    </main>
  );
}