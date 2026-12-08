import React, { useState } from 'react';
import { coverage } from '../data/demo.js';
import './Availability.css';

export default function Availability({ onLocation }) {
  const [pin, setPin] = useState('');
  const [checked, setChecked] = useState('');
  const match = coverage[checked];

  return (
    <section className="section availability" id="where-to-buy">
      <div><p className="eyebrow">Where to buy</p><h2>Find Water near you.</h2><p>Try the delivery and stockist preview with an example Indian PIN code.</p></div>
      <div className="locator">
        <form onSubmit={(event) => { event.preventDefault(); setChecked(pin); }}>
          <label>Delivery PIN code<input autoComplete="postal-code" inputMode="numeric" pattern="[1-9][0-9]{5}" maxLength={6} required value={pin} placeholder="Enter 6 digits" onChange={(event) => setPin(event.target.value.replace(/[^0-9]/g, ''))} /></label>
          <button className="button primary" type="submit">Check availability</button>
        </form>
        <div className="filters" aria-label="Example PIN codes">
          {Object.keys(coverage).map((example) => <button type="button" key={example} onClick={() => { setPin(example); setChecked(example); }}>{example}</button>)}
        </div>
        <div aria-live="polite">
          {checked && <div className="location-result">
            <strong>{match ? 'Sample coverage · ' + match.city : 'No sample coverage for ' + checked}</strong>
            <p>{match ? 'Example stockist: ' + match.outlet + '. Delivery enquiry available in this demo.' : 'You can still include this PIN code in a bulk enquiry.'}</p>
            <button className="button outline" type="button" onClick={() => onLocation(checked)}>Use PIN in enquiry</button>
          </div>}
        </div>
      </div>
    </section>
  );
}
