import React from 'react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="site-footer">
      <a className="wordmark" href="#/">Water<span>.</span></a>
      <nav aria-label="Footer navigation">
        <a href="#/faq">FAQ</a>
        <a href="#/contact">Bulk Enquiry</a>
      </nav>
      <p>Client demo · Illustrative products and coverage</p>
    </footer>
  );
}
