import React from 'react';
import './Faq.css';

export default function Faq() {
  return (
    <section className="section faq" id="faq">
      <div><p className="eyebrow">FAQ</p><h2>Good to know.</h2></div>
      <div>
        <details><summary>Which format should I choose?</summary><p>Try the 250 mL format for welcome tables, 500 mL for individual use, 1 L for longer outings or shared meals, and 20 L for dispensers. These are sample formats.</p></details>
        <details><summary>How many cases do I need?</summary><p>Choose a bottle size and enter the number of bottles you need. The planner rounds up to the next whole case.</p></details>
        <details><summary>Can I order for a venue or event?</summary><p>Prepare a bulk enquiry with your city, preferred size, quantity and date. The demo creates a brief you can copy.</p></details>
        <details><summary>How do I find a stockist?</summary><p>Try one of the example PIN codes in Where to Buy to see how a stockist listing would appear.</p></details>
      </div>
    </section>
  );
}
