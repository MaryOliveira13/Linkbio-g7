import { config } from './config';

export function Opening() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-frame">
        <img className="hero-media" src={config.opening.image} srcSet="/media/g7-opening-grupo7-small.webp 640w, /media/g7-opening-grupo7.webp 1080w" sizes="(max-width: 500px) 100vw, 500px" width="1080" height="800" alt="Scooters em frente à loja G7 Scooters" fetchPriority="high" />
      </div>
      <div className="hero-brand">
        <img className="hero-logo" src="/media/g7-hero-logo.webp" width="300" height="297" alt={config.name} />
        <h1 id="hero-title">GRUPO 7</h1>
        <p>A família que mais cresce!</p>
        <nav className="hero-socials" aria-label="Redes sociais da G7 Scooters">
          <a href="https://www.instagram.com/g7scooters/" target="_blank" rel="noopener noreferrer" aria-label="Instagram da G7 Scooters">
            <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
          </a>
          <a href="https://www.facebook.com/thermo.vini" target="_blank" rel="noopener noreferrer" aria-label="Facebook da G7 Scooters">
            <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M14 21v-8h2.7l.4-3H14V8c0-.9.3-1.5 1.6-1.5h1.7V3.8a22 22 0 0 0-2.5-.1c-2.5 0-4.2 1.5-4.2 4.3v2H8v3h2.6v8H14Z"/></svg>
          </a>
        </nav>
      </div>
    </section>
  );
}
