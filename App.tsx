import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Profile from './components/Profile';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AiConsultant from './components/AiConsultant';

const App: React.FC = () => {
  return (
    <div className="min-h-screen font-sans selection:bg-brand-accent selection:text-brand-dark">
      <Header />
      <main>
        <Hero />
        <Services />
        <AiConsultant />
        <Portfolio />
        <Profile />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;