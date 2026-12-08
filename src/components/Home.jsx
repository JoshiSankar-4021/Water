import React from 'react';
import { products } from '../data/demo.js';
import Hero from './Hero.jsx';
import './Home.css';

export default function Home() {
  return (
    <div className="home">
      <Hero />
      <section className="section home-range" aria-labelledby="home-range-title">
        <div className="home-range-copy">
          <p className="eyebrow">The range</p>
          <h2 id="home-range-title">From a bottle to a case.</h2>
          <p>Choose a small bottle for guests, an everyday size to carry, or a dispenser jar for shared spaces.</p>
          <ul className="home-sizes" aria-label="Illustrative product sizes">
            {products.map(({ size }) => <li key={size}>{size}</li>)}
          </ul>
          <a className="button primary" href="#/products">Compare sizes and case quantities</a>
        </div>
        <img src="/images/studio-range.webp" alt="Four unbranded water formats, from a small bottle to a dispenser jar" width="1440" height="810" loading="lazy" />
      </section>
      <section className="section home-order" aria-label="Availability and bulk orders">
        <article>
          <p className="eyebrow">Where to buy</p>
          <h2>Find Water near you.</h2>
          <p>Enter your PIN code to preview local stockists and delivery coverage.</p>
          <a className="button outline" href="#/where-to-buy">Check availability</a>
        </article>
        <article>
          <p className="eyebrow">Hospitality &amp; events</p>
          <h2>Planning for a crowd?</h2>
          <p>Start an order brief for your venue, office, or event.</p>
          <a className="button outline" href="#/contact">Prepare a bulk enquiry</a>
        </article>
      </section>
    </div>
  );
}
