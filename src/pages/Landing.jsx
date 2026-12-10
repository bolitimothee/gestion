import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowDownRight,
  ArrowRight,
  Banknote,
  BookOpen,
  Boxes,
  Check,
  ChevronDown,
  ClipboardList,
  Cloud,
  Download,
  FileSpreadsheet,
  FileText,
  Headphones,
  LogIn,
  Menu,
  PackageCheck,
  ShoppingCart,
  Smartphone,
  Store,
  Users,
  Wallet,
  WifiOff,
  X,
  Zap,
} from 'lucide-react';
import './Landing.css';

const adminWhatsApp = '2250797629193';

const problems = [
  { icon: BookOpen, title: 'Les cahiers se perdent', text: 'Une page arrachée ou un cahier égaré, et l’historique des ventes disparaît.' },
  { icon: Boxes, title: 'Le stock devient flou', text: 'Difficile de savoir quoi recommander quand les entrées et sorties ne sont pas suivies.' },
  { icon: Users, title: 'Les dettes s’oublient', text: 'Gardez une trace claire des sommes dues et des paiements de vos clients.' },
  { icon: Wallet, title: 'Les bénéfices restent inconnus', text: 'Suivez vos ventes et vos dépenses pour mieux comprendre vos résultats.' },
  { icon: WifiOff, title: 'Le réseau vous ralentit', text: 'Continuez à travailler même lorsque la connexion internet est interrompue.' },
  { icon: Zap, title: 'Le comptage prend du temps', text: 'Consacrez plus de temps à vos clients et moins aux calculs de fin de journée.' },
];

const features = [
  { icon: ShoppingCart, title: 'Vendre', text: 'Un panier multi-produits simple pour enregistrer une vente en quelques gestes.' },
  { icon: ClipboardList, title: 'Commandes', text: 'Suivez les commandes et leur livraison depuis un seul endroit.' },
  { icon: Banknote, title: 'Mes ventes', text: 'Consultez l’historique et retrouvez les paiements qui restent à encaisser.' },
  { icon: PackageCheck, title: 'Stock', text: 'Suivez les mouvements et repérez rapidement les stocks bas.' },
  { icon: Wallet, title: 'Mon argent', text: 'Visualisez chiffre d’affaires, dépenses, bénéfices et trésorerie.' },
  { icon: Users, title: 'Clients', text: 'Retrouvez les fiches clients et les créances associées.' },
];

const reasons = [
  { icon: WifiOff, title: 'Hors ligne', text: 'Les fonctions principales restent accessibles sans réseau.' },
  { icon: Zap, title: 'Rapide à prendre en main', text: 'Un parcours de vente court, pensé pour le comptoir.' },
  { icon: Smartphone, title: 'Installable', text: 'Ajoutez ViewY à l’écran d’accueil de votre téléphone.' },
  { icon: Banknote, title: 'Pensé pour ici', text: 'Des montants en FCFA et les moyens de paiement locaux.' },
  { icon: FileSpreadsheet, title: 'Vos exports', text: 'Téléchargez vos données en PDF ou CSV.' },
  { icon: Headphones, title: 'Un contact direct', text: 'Échangez avec l’administration par WhatsApp.' },
];

const plans = [
  { id: 'hebdo', name: 'Hebdomadaire', price: '3 000', period: '/ semaine' },
  { id: 'mensuel', name: 'Mensuel', price: '8 000', period: '/ mois', badge: 'Le plus populaire' },
  { id: 'annuel', name: 'Annuel', price: '80 000', period: '/ an', badge: 'Économisez 16 000 FCFA' },
];

const included = [
  '1 utilisateur',
  'Tous les modules ViewY',
  'Support WhatsApp',
  'Exports PDF et CSV',
  'Mode hors ligne',
];

const questions = [
  ['Ça marche vraiment sans internet ?', 'Oui. ViewY permet de continuer les opérations principales hors ligne. Les données en attente se synchronisent lorsque la connexion revient.'],
  ['Comment se passe le paiement ?', 'Après votre demande, l’administration vous contacte sur WhatsApp pour confirmer l’abonnement et vous indiquer les modalités de paiement. Wave, Orange Money et les espèces sont acceptés.'],
  ['Mes données sont-elles sauvegardées ?', 'Les données sont associées à votre compte et synchronisées avec le service lorsque la connexion est disponible. Vous pouvez aussi exporter vos données en PDF ou CSV.'],
  ['Puis-je arrêter quand je veux ?', 'Les abonnements sont proposés par période hebdomadaire, mensuelle ou annuelle. Contactez l’administration pour toute question sur l’arrêt ou le renouvellement.'],
  ['Sur quels appareils ça fonctionne ?', 'ViewY fonctionne dans un navigateur moderne sur Android, iPhone, iPad et ordinateur.'],
  ['Comment installer l’application ?', 'Ouvrez ViewY dans Chrome sur Android ou Safari sur iPhone/iPad, puis utilisez l’option d’installation ou d’ajout à l’écran d’accueil.'],
  ['Y a-t-il un engagement ?', 'Chaque formule correspond à la période affichée. Les conditions de renouvellement sont confirmées avec l’administration au moment de l’activation.'],
  ['Comment vous contacter ?', 'Écrivez-nous sur WhatsApp au +225 07 97 62 91 93.'],
];

const legalNotices = {
  privacy: {
    title: 'Politique de confidentialité',
    text: 'Les informations saisies dans la demande sont transmises à l’administration dans le message WhatsApp que vous choisissez d’envoyer. Cette page ne crée pas de compte et ne stocke pas le formulaire. WhatsApp applique ses propres conditions de traitement des données.',
  },
  terms: {
    title: 'Conditions d’utilisation',
    text: 'L’accès à ViewY est activé après examen de votre demande par l’administration. La formule et son tarif sont confirmés avant activation. L’utilisation du service implique le respect des consignes communiquées lors de cette confirmation.',
  },
  legal: {
    title: 'Mentions légales',
    text: 'ViewY est un outil de gestion commerciale destiné aux commerçants. Pour toute question relative au service ou à son éditeur, contactez l’administration sur WhatsApp au +225 07 97 62 91 93.',
  },
};

function ScreenshotFrame({ src, alt, label, className = '' }) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <div className={`landing-screenshot ${className}`}>
      {!imageFailed ? (
        <img src={src} alt={alt} loading="lazy" onError={() => setImageFailed(true)} />
      ) : (
        <div className="landing-screenshot-empty" aria-label={`${label} : capture à ajouter`}>
          <Smartphone size={30} aria-hidden="true" />
          <span>{label}</span>
          <small>Capture ViewY à ajouter</small>
        </div>
      )}
    </div>
  );
}

export default function Landing() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [legalNotice, setLegalNotice] = useState(null);

  function closeMenu() {
    setMenuOpen(false);
  }

  function showLegalNotice(event, key) {
    event.preventDefault();
    setLegalNotice(legalNotices[key]);
  }

  return (
    <div className="landing">
      <header className="landing-header">
        <div className="landing-header-inner">
          <Link className="landing-brand" to="/" aria-label="ViewY, accueil" onClick={closeMenu}>
            <img src="/viewy-logo.png" alt="" />
            <span>ViewY</span>
          </Link>
          <button
            className="landing-menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={menuOpen}
            aria-controls="landing-navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
          <nav id="landing-navigation" className={`landing-nav${menuOpen ? ' is-open' : ''}`} aria-label="Navigation principale">
            <a href="#fonctionnalites" onClick={closeMenu}>Fonctionnalités</a>
            <a href="#tarifs" onClick={closeMenu}>Tarifs</a>
            <a href="#installation" onClick={closeMenu}>Installation</a>
            <a href="#contact" onClick={closeMenu}>Contact</a>
            <Link className="landing-login-link" to="/login" onClick={closeMenu}>
              <LogIn size={16} aria-hidden="true" /> Se connecter
            </Link>
            <Link className="btn btn-primary landing-header-cta" to="/demande-acces" onClick={closeMenu}>
              Demander un accès <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </nav>
        </div>
      </header>

      <main>
        <section className="landing-hero">
          <div className="landing-container landing-hero-grid">
            <div className="landing-hero-copy">
              <span className="landing-eyebrow"><span /> L’outil de gestion des commerces ivoiriens</span>
              <h1>Gérez votre commerce,<br /><em>même sans internet.</em></h1>
              <p>Vendez, suivez votre stock, encaissez et connaissez vos bénéfices, en 3 taps, en FCFA, même quand le réseau coupe.</p>
              <div className="landing-hero-actions">
                <Link className="btn btn-primary landing-main-cta" to="/demande-acces">
                  Demander un accès <ArrowRight size={18} aria-hidden="true" />
                </Link>
                <span className="landing-hero-note"><Check size={15} /> Sans engagement <i /> <Check size={15} /> Support WhatsApp</span>
              </div>
              <a className="landing-scroll-link" href="#fonctionnalites">Découvrir ViewY <ArrowDownRight size={16} aria-hidden="true" /></a>
            </div>
            <div className="landing-hero-visual">
              <div className="landing-visual-caption"><span>VIEWY / TABLEAU DE BORD</span><span>01 — 03</span></div>
              <ScreenshotFrame
                src="/screenshot-dashboard.png"
                alt="Aperçu du tableau de bord de ViewY"
                label="Tableau de bord"
                className="landing-hero-shot"
              />
              <div className="landing-visual-tag"><WifiOff size={16} /> Disponible hors ligne</div>
              <div className="landing-visual-index" aria-hidden="true">VY.</div>
            </div>
          </div>
        </section>

        <section className="landing-trust" aria-label="ViewY en bref">
          <div className="landing-container landing-trust-inner">
            <p><span className="landing-stars" aria-label="Note 4,8 sur 5">★★★★★</span> <strong>4,8/5</strong></p>
            <span className="landing-trust-divider" />
            <p><strong>50+</strong> commerçants utilisent ViewY</p>
            <span className="landing-trust-divider" />
            <p><span aria-hidden="true">🇨🇮</span> Conçu pour la Côte d’Ivoire</p>
          </div>
        </section>

        <section className="landing-section landing-section-light" id="problemes">
          <div className="landing-container">
            <div className="landing-section-heading">
              <span className="landing-kicker">LE QUOTIDIEN, ON LE CONNAÎT</span>
              <h2>Gérer un commerce,<br />c’est déjà assez compliqué.</h2>
              <p>Les petits oublis coûtent du temps, de l’argent et de l’énergie. ViewY rassemble l’essentiel au même endroit.</p>
            </div>
            <div className="landing-problem-grid">
              {problems.map(({ icon: Icon, title, text }, index) => (
                <article className="landing-problem" key={title} style={{ '--item-index': index }}>
                  <span className="landing-icon-box">{React.createElement(Icon, { size: 20, 'aria-hidden': true })}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="landing-section landing-section-dark" id="fonctionnalites">
          <div className="landing-container">
            <div className="landing-section-heading landing-heading-light">
              <span className="landing-kicker">VOTRE COMMERCE, EN UN SEUL ENDROIT</span>
              <h2>Tout ce qu’il faut pour<br />gérer votre commerce.</h2>
              <p>Des outils concrets pour les ventes, le stock et le suivi de votre activité.</p>
            </div>
            <div className="landing-feature-grid">
              {features.map(({ icon: Icon, title, text }, index) => (
                <article className="landing-feature" key={title} style={{ '--item-index': index }}>
                  <span className="landing-feature-icon">{React.createElement(Icon, { size: 22, 'aria-hidden': true })}</span>
                  <span className="landing-feature-number">0{index + 1}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="landing-section landing-section-light landing-gallery-section">
          <div className="landing-container">
            <div className="landing-gallery-heading">
              <div className="landing-section-heading">
                <span className="landing-kicker">APERÇU DU PRODUIT</span>
                <h2>Simple à voir.<br />Simple à utiliser.</h2>
              </div>
              <p>Aperçu réel de l’application ViewY.</p>
            </div>
            <div className="landing-gallery-grid">
              <figure><ScreenshotFrame src="/screenshot-dashboard.png" alt="Tableau de bord de ViewY" label="Tableau de bord" /><figcaption><span>01</span> Tableau de bord</figcaption></figure>
              <figure><ScreenshotFrame src="/screenshot-vente.png" alt="Écran de vente de ViewY" label="Écran de vente" /><figcaption><span>02</span> Vente</figcaption></figure>
              <figure><ScreenshotFrame src="/screenshot-stock.png" alt="Gestion du stock dans ViewY" label="Gestion du stock" /><figcaption><span>03</span> Stock</figcaption></figure>
            </div>
          </div>
        </section>

        <section className="landing-section landing-section-dark landing-reasons-section">
          <div className="landing-container landing-reasons-layout">
            <div className="landing-section-heading landing-heading-light">
              <span className="landing-kicker">POURQUOI VIEWY</span>
              <h2>Fait pour votre réalité.</h2>
              <p>Un outil pratique, adapté au rythme des commerces et aux habitudes de paiement locales.</p>
              <Link className="landing-text-link" to="/demande-acces">Parler de votre activité <ArrowRight size={17} /></Link>
            </div>
            <div className="landing-reasons-grid">
              {reasons.map(({ icon: Icon, title, text }, index) => (
                <article className="landing-reason" key={title} style={{ '--item-index': index }}>
                  {React.createElement(Icon, { size: 21, 'aria-hidden': true })}
                  <div><h3>{title}</h3><p>{text}</p></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="landing-section landing-section-light" id="comment-ca-marche">
          <div className="landing-container">
            <div className="landing-section-heading">
              <span className="landing-kicker">TROIS ÉTAPES</span>
              <h2>Votre accès, simplement.</h2>
            </div>
            <div className="landing-steps">
              <article><span className="landing-step-number">01</span><h3>Faites votre demande</h3><p>Remplissez le formulaire avec les informations de votre boutique.</p></article>
              <ArrowRight className="landing-step-arrow" size={22} aria-hidden="true" />
              <article><span className="landing-step-number">02</span><h3>Choisissez votre abonnement</h3><p>Hebdomadaire, mensuel ou annuel, selon votre besoin.</p></article>
              <ArrowRight className="landing-step-arrow" size={22} aria-hidden="true" />
              <article><span className="landing-step-number">03</span><h3>Échangez sur WhatsApp</h3><p>L’administration vous contacte pour confirmer et activer votre compte.</p></article>
            </div>
          </div>
        </section>

        <section className="landing-section landing-install-section" id="installation">
          <div className="landing-container landing-install-layout">
            <div className="landing-install-intro">
              <span className="landing-kicker">DANS VOTRE POCHE</span>
              <h2><Smartphone size={31} aria-hidden="true" /> Installez ViewY sur votre téléphone.</h2>
              <p>ViewY est une application web. Pas besoin du Play Store ni de l’App Store.</p>
              <div className="landing-install-note"><Cloud size={19} aria-hidden="true" /><span>Une fois installée, ViewY continue de fonctionner même sans internet.</span></div>
            </div>
            <div className="landing-install-options">
              <article className="landing-install-option">
                <span className="landing-platform-icon"><Smartphone size={21} /></span>
                <div><span className="landing-kicker">ANDROID</span><h3>Depuis Chrome</h3>
                  <ol><li>Ouvrez le menu <strong>⋮</strong></li><li>Choisissez « Installer l’application »</li><li>Confirmez l’installation</li></ol>
                </div>
              </article>
              <article className="landing-install-option">
                <span className="landing-platform-icon"><Download size={21} /></span>
                <div><span className="landing-kicker">IPHONE / IPAD</span><h3>Depuis Safari</h3>
                  <ol><li>Appuyez sur le bouton Partager</li><li>Choisissez « Sur l’écran d’accueil »</li><li>Appuyez sur « Ajouter »</li></ol>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="landing-section landing-section-light landing-pricing-section" id="tarifs">
          <div className="landing-container">
            <div className="landing-section-heading landing-pricing-heading">
              <span className="landing-kicker">CHOISISSEZ VOTRE FORMULE</span>
              <h2>Des tarifs simples,<br />adaptés à votre commerce.</h2>
              <p>Un abonnement adapté à votre rythme, avec les mêmes outils ViewY.</p>
            </div>
            <div className="landing-pricing-grid">
              {plans.map((plan) => (
                <article className={`landing-plan${plan.id === 'mensuel' ? ' is-popular' : ''}`} key={plan.id}>
                  {plan.badge && <span className="landing-plan-badge">{plan.badge}</span>}
                  <span className="landing-plan-name">{plan.name}</span>
                  <p className="landing-plan-price"><strong>{plan.price}</strong><span>FCFA</span></p>
                  <p className="landing-plan-period">{plan.period}</p>
                  <div className="landing-plan-rule" />
                  <ul>{included.map((item) => <li key={item}><Check size={16} aria-hidden="true" /> {item}</li>)}</ul>
                  <Link className={`btn ${plan.id === 'mensuel' ? 'btn-primary' : 'btn-secondary'} landing-plan-cta`} to={`/demande-acces?plan=${plan.id}`}>
                    Choisir ce forfait <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </article>
              ))}
            </div>
            <p className="landing-pricing-note">Sans engagement · Paiement par Wave, Orange Money ou espèces</p>
          </div>
        </section>

        <section className="landing-beta-section">
          <div className="landing-container landing-beta-inner">
            <span className="landing-beta-mark"><Store size={23} aria-hidden="true" /></span>
            <div><span className="landing-kicker">LANCEMENT VIEWY</span><h2>Bêta ouverte — 50 places disponibles</h2><p>Rejoignez les premiers commerçants à découvrir ViewY et partagez vos retours avec l’équipe.</p></div>
            <Link className="btn btn-primary" to="/demande-acces">Demander mon accès <ArrowRight size={17} /></Link>
          </div>
        </section>

        <section className="landing-section landing-section-light landing-faq-section" id="faq">
          <div className="landing-container landing-faq-layout">
            <div className="landing-section-heading">
              <span className="landing-kicker">VOS QUESTIONS</span>
              <h2>Les réponses,<br />sans détour.</h2>
              <a className="landing-text-link" href={`https://wa.me/${adminWhatsApp}`} target="_blank" rel="noreferrer">Écrire sur WhatsApp <ArrowRight size={17} /></a>
            </div>
            <div className="landing-faq-list">
              {questions.map(([question, answer]) => (
                <details key={question}>
                  <summary>{question}<ChevronDown size={18} aria-hidden="true" /></summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="landing-final-cta">
          <div className="landing-container landing-final-cta-inner">
            <span className="landing-kicker">À VOUS DE JOUER</span>
            <h2>Prêt à simplifier<br />votre gestion ?</h2>
            <p>Rejoignez les commerçants qui ont dit adieu aux cahiers.</p>
            <Link className="btn btn-primary landing-main-cta" to="/demande-acces">Demander mon accès <ArrowRight size={18} /></Link>
          </div>
        </section>
      </main>

      <footer className="landing-footer" id="contact">
        <div className="landing-container">
          <div className="landing-footer-main">
            <div className="landing-footer-brand">
              <Link className="landing-brand" to="/"><img src="/viewy-logo.png" alt="" /><span>ViewY</span></Link>
              <p>La gestion de votre commerce, plus claire au quotidien.</p>
            </div>
            <div className="landing-footer-links">
              <span className="landing-kicker">EXPLORER</span>
              <a href="#fonctionnalites">Fonctionnalités</a>
              <a href="#tarifs">Tarifs</a>
              <a href="#installation">Installation</a>
            </div>
            <div className="landing-footer-links">
              <span className="landing-kicker">CONTACT DIRECT</span>
              <a href={`https://wa.me/${adminWhatsApp}`} target="_blank" rel="noreferrer">WhatsApp : +225 07 97 62 91 93</a>
              <a href="tel:+2250797629193">Appeler l’administration</a>
            </div>
          </div>
          <div className="landing-footer-bottom">
            <span>© 2025 ViewY — Conçu pour les commerçants de Côte d’Ivoire 🇨🇮</span>
            <div className="landing-legal-links">
              <a href="#politique" onClick={(event) => showLegalNotice(event, 'privacy')}>Politique de confidentialité</a>
              <a href="#conditions" onClick={(event) => showLegalNotice(event, 'terms')}>Conditions d’utilisation</a>
              <a href="#mentions" onClick={(event) => showLegalNotice(event, 'legal')}>Mentions légales</a>
            </div>
          </div>
        </div>
      </footer>

      {legalNotice && (
        <div className="landing-legal-overlay" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setLegalNotice(null); }}>
          <section className="landing-legal-dialog" role="dialog" aria-modal="true" aria-labelledby="landing-legal-title">
            <button type="button" className="landing-legal-close" aria-label="Fermer" onClick={() => setLegalNotice(null)}><X size={20} /></button>
            <span className="landing-kicker">VIEWY / INFORMATIONS</span>
            <h2 id="landing-legal-title">{legalNotice.title}</h2>
            <p>{legalNotice.text}</p>
          </section>
        </div>
      )}
    </div>
  );
}