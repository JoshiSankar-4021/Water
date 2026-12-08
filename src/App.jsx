import React, { useEffect, useRef, useState } from 'react';
import Availability from './components/Availability.jsx';
import Catalogue from './components/Catalogue.jsx';
import Enquiry from './components/Enquiry.jsx';
import Faq from './components/Faq.jsx';
import Footer from './components/Footer.jsx';
import Header from './components/Header.jsx';
import Home from './components/Home.jsx';
import Quality from './components/Quality.jsx';
import './App.css';

const screens = ['products', 'our-water', 'where-to-buy', 'contact', 'faq'];

function readScreen() {
  const path = window.location.hash.replace(/^#\/?/, '');
  return screens.includes(path) ? path : 'home';
}

export default function App() {
  const [plan, setPlan] = useState({ location: '', size: '500 mL', quantity: '' });
  const [screen, setScreen] = useState(readScreen);
  const main = useRef(null);
  const initialScreen = useRef(screen);

  useEffect(() => {
    function updateScreen() { setScreen(readScreen()); }
    window.addEventListener('hashchange', updateScreen);
    return () => window.removeEventListener('hashchange', updateScreen);
  }, []);

  useEffect(() => {
    if (initialScreen.current !== screen) main.current?.focus({ preventScroll: true });
    initialScreen.current = screen;
  }, [screen]);

  function openEnquiry(values) {
    setPlan((current) => ({ ...current, ...values }));
    window.location.hash = '/contact';
  }

  const content = {
    home: <Home />,
    products: <Catalogue onPlan={(product, quantity) => openEnquiry({ size: product.size, quantity: String(quantity) })} />,
    'our-water': <Quality />,
    'where-to-buy': <Availability onLocation={(pin) => openEnquiry({ location: pin })} />,
    contact: <Enquiry plan={plan} setPlan={setPlan} />,
    faq: <Faq />,
  };
  const hasBackdrop = screen === 'home' || screen === 'our-water';

  return (
    <div className="app-shell">
      <Header screen={screen} />
      <div className={hasBackdrop ? 'screen-scroll screen-backdrop' : 'screen-scroll'} key={screen}>
        <main ref={main} tabIndex={-1}>{content[screen]}</main>
        <Footer />
      </div>
    </div>
  );
}
