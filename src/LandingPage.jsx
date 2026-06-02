import React from 'react';
import './LandingPage.css';

import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function LandingPage() {
  return (
    <div className="landing-wrapper">
      <Header />
      <Hero />
      <Features />
      <Contact />
      <Footer />
    </div>
  );
}
