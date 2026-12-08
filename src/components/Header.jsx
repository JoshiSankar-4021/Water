import React from 'react';
import './Header.css';

const links = [
  ['home', 'Home'],
  ['products', 'Products'],
  ['our-water', 'Our Water'],
  ['where-to-buy', 'Where to Buy'],
];

export default function Header({ screen }) {
  return (
    <header className="header" id="top">
      <a className="wordmark" href="#/">Water<span>.</span></a>
      <nav aria-label="Main navigation">
        {links.map(([path, label]) => (
          <a key={path} href={path === 'home' ? '#/' : '#/' + path} aria-current={screen === path ? 'page' : undefined}>{label}</a>
        ))}
      </nav>
      <a className="button outline" href="#/contact" aria-current={screen === 'contact' ? 'page' : undefined}>Bulk Enquiry</a>
    </header>
  );
}
