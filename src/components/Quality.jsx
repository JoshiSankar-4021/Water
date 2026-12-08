import React from 'react';
import MotionBackdrop from './MotionBackdrop.jsx';
import './Quality.css';

export default function Quality() {
  return (
    <section className="quality section" id="our-water">
      <MotionBackdrop poster="/images/water-surface-poster.webp" video="/videos/water-surface.mp4" label="the water ripples video" />
      <div className="quality-copy">
        <p className="eyebrow">Our Water</p>
        <h2>Know your water.</h2>
        <p>Water is a bottled drinking water concept for everyday purchases and occasions that need a little planning.</p>
        <details><summary>Source and bottling</summary><p>The product information will identify the water source, bottling location and treatment process once verified.</p></details>
        <details><summary>Quality and traceability</summary><p>Verified quality reports and batch information will be available here when supplied.</p></details>
      </div>
    </section>
  );
}
