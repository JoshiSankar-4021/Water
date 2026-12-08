import React, { useState } from 'react';
import { products } from '../data/demo.js';
import './Enquiry.css';

export default function Enquiry({ plan, setPlan }) {
  const [draft, setDraft] = useState('');
  const [copied, setCopied] = useState(false);
  const [copyMessage, setCopyMessage] = useState('');
  const activeDraft = draft && draft.plan === plan ? draft.text : '';

  function prepareEnquiry(event) {
    event.preventDefault();
    const details = new FormData(event.currentTarget);
    const product = products.find(({ size }) => size === details.get('Product size'));
    const units = Number(details.get('Estimated units'));
    const text = ['Water | Bulk enquiry', ...Array.from(details, ([label, value]) => label + ': ' + (value || 'Flexible'))];
    if (product.units > 1) text.push('Estimated cases: ' + Math.ceil(units / product.units));
    setDraft({ text: text.join('\n'), plan });
    setCopied(false);
    setCopyMessage('');
  }

  async function copyDraft() {
    try {
      await navigator.clipboard.writeText(activeDraft);
      setCopied(true);
      setCopyMessage('Enquiry copied.');
    } catch {
      setCopyMessage('Select the brief and copy it manually.');
    }
  }

  return (
    <section className="enquiry section" id="contact">
      <div>
        <p className="eyebrow">Hospitality & events</p>
        <h2>Bring Water<br />to the table.</h2>
        <p>Build a bulk order brief for your hotel, restaurant, office or next event.</p>
        <p className="demo-note">Demo enquiries stay in this browser. You can copy the brief to share it.</p>
      </div>
      <form onSubmit={prepareEnquiry} onChange={() => setDraft('')}>
        <label>Name<input name="Name" autoComplete="name" required /></label>
        <label>Email<input name="Email" type="email" autoComplete="email" required /></label>
        <label>City or PIN code<input name="City or PIN code" value={plan.location} onChange={(event) => setPlan({ ...plan, location: event.target.value })} required /></label>
        <label>Product size<select name="Product size" value={plan.size} onChange={(event) => setPlan({ ...plan, size: event.target.value })}>{products.map(({ size }) => <option key={size}>{size}</option>)}</select></label>
        <label>Estimated {plan.size === '20 L' ? 'jars' : 'bottles'}<input name="Estimated units" type="number" min="1" max="1000000" value={plan.quantity} onChange={(event) => setPlan({ ...plan, quantity: event.target.value })} required /></label>
        <label>Required date<input name="Required date" type="date" /></label>
        <button className="button primary" type="submit">Prepare enquiry</button>
        {activeDraft && <div className="draft">
          <label>Enquiry brief<textarea value={activeDraft} readOnly rows="8" /></label>
          <button type="button" className="button outline" onClick={copyDraft}>{copied ? 'Copied' : 'Copy brief'}</button>
          <span role="status">{copyMessage}</span>
        </div>}
      </form>
    </section>
  );
}
