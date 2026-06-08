import React from 'react';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: "CSRDExpress — CSRDExpress",
  description: "CSRDExpress",
  url: 'http://localhost:3000',
};

export default function LandingPage() {
  return (
    <main>
      

      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <h1>CSRDExpress</h1>
          <p className="subtitle">CSRDExpress</p>
          <div className="cta-group">
            <a href="/contact" className="btn btn-lg btn-primary">Commencer</a>
            <a href="#features" className="btn btn-lg btn-secondary">En savoir plus</a>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="features" className="features">
        <div className="container">
          <h2>Nos services</h2>
          <div className="grid">
            <div className="card"><h3>Rapide à mettre en place</h3><p>Démarrez en quelques minutes, sans configuration complexe.</p></div>
            <div className="card"><h3>Fiable au quotidien</h3><p>Une base solide pensée pour durer et évoluer avec vous.</p></div>
            <div className="card"><h3>Pensé pour vous</h3><p>Une expérience claire, centrée sur l'essentiel.</p></div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section id="cta" className="final-cta">
        <div className="container">
          <h2>Contactez CSRDExpress</h2>
          <p>CSRDExpress</p>
          <a href="/contact" className="btn btn-lg btn-white">Commencer</a>
        </div>
      </section>
    </main>
  );
}
