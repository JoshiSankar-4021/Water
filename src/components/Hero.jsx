import React from 'react';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="headline">
      <img className="hero-image" src="/images/studio-bottle.webp" alt="" fetchPriority="high" />
      <div className="hero-copy">
        <p className="eyebrow">Bottled drinking water</p>
        <h1 id="headline">Water for<br /><em>every day.</em></h1>
        <p>From the bottle you take on the go to the cases you order for a room full of guests.</p>
        <a className="button primary" href="#/products">Explore the range</a>
      </div>
    </section>
  );
}
