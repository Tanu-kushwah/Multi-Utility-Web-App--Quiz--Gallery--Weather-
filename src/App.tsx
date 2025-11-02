import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Quiz from './components/Quiz';
import Carousel from './components/Carousel';
import WeatherWidget from './components/WeatherWidget';
import QuoteWidget from './components/QuoteWidget';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <Header />
      <main>
        <Hero />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
          <Quiz />
          <Carousel />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <WeatherWidget />
            <QuoteWidget />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default App;