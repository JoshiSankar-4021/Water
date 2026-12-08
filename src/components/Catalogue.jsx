import React, { useState } from 'react';
import { formatNumber, products } from '../data/demo.js';
import './Catalogue.css';

export default function Catalogue({ onPlan }) {
  const [filter, setFilter] = useState('All formats');
  const [selected, setSelected] = useState(products[1]);
  const [quantity, setQuantity] = useState('100');
  const count = Number(quantity);
  const cases = Number.isInteger(count) && count > 0 && count <= 1000000
    ? Math.ceil(count / selected.units)
    : 0;
  const visible = products.filter((product) => filter === 'All formats' || (filter === 'Jars' ? product.units === 1 : product.units > 1));

  function changeFilter(nextFilter) {
    setFilter(nextFilter);
    if (nextFilter === 'Jars') setSelected(products[3]);
    if (nextFilter === 'Bottles' && selected.units === 1) setSelected(products[1]);
  }

  return (
    <section className="section products" id="products">
      <div className="section-heading">
        <div><p className="eyebrow">The range</p><h2>Find your fit.</h2></div>
        <p>Choose a format for your next meeting, meal or event. Sizes and pack counts are illustrative.</p>
      </div>
      <div className="catalogue">
        <img className="range-image" src="/images/studio-range.webp" alt="Four unbranded water packages, from a small bottle to a large dispenser jar" loading="lazy" />
        <div className="range-controls">
          <div className="filters" aria-label="Filter product formats">
            {['All formats', 'Bottles', 'Jars'].map((item) => (
              <button key={item} type="button" aria-pressed={filter === item} onClick={() => changeFilter(item)}>{item}</button>
            ))}
          </div>
          <div className="product-list" aria-label="Choose a product">
            {visible.map((product) => (
              <button className="product-option" key={product.size} type="button" aria-pressed={selected === product} onClick={() => setSelected(product)}>
                <strong>{product.size}</strong><span>{product.name}<small>{product.use}</small></span>
              </button>
            ))}
          </div>
        </div>
      </div>
      <form className="planner" onSubmit={(event) => { event.preventDefault(); if (cases) onPlan(selected, count); }}>
        <div><h3>Plan your quantity</h3><p>{selected.size} · {selected.units === 1 ? 'Individual jars' : selected.units + ' bottles per case'}</p></div>
        <label>Estimated {selected.units === 1 ? 'jars' : 'bottles'}<input type="number" min="1" max="1000000" required value={quantity} onChange={(event) => setQuantity(event.target.value)} /></label>
        <output aria-live="polite">{cases ? formatNumber.format(cases) + (selected.units === 1 ? (cases === 1 ? ' jar' : ' jars') : (cases === 1 ? ' case' : ' cases')) : 'Enter a quantity'}</output>
        <button className="button primary" type="submit">Use in enquiry</button>
      </form>
    </section>
  );
}
