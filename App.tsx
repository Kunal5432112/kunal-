import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Catalog from './components/Catalog';
import Services from './components/Services';
import WatchCustomizer from './components/WatchCustomizer';
import GiftFinder from './components/GiftFinder';
import About from './components/About';
import Reviews from './components/Reviews';
import Contact from './components/Contact';
import { Clock, ShieldAlert, CheckCircle2, Phone, Mail, MapPin } from 'lucide-react';
import { STORE_DETAILS } from './data';
import { Product } from './types';

export default function App() {
  const [prefilledInquiryText, setPrefilledInquiryText] = useState<string>('');
  const [inquiryTriggerCounter, setInquiryTriggerCounter] = useState<number>(0);

  // Callback when a user clicks "Quick Inquire" on a standard catalog watch or gift match
  const handleInquireProduct = (product: Product) => {
    const text = `Hello New Prakash team, I'm interested in reserving or checking the availability of this timepiece:
- Model Name: ${product.name}
- Brand: ${product.brand}
- Subcategory: ${product.subcategory}
- Price: ₹${product.price.toLocaleString('en-IN')}

Please let me know if this model is in stock or when I can visit the store to inspect it. Thank you!`;
    
    setPrefilledInquiryText(text);
    setInquiryTriggerCounter((prev) => prev + 1);
  };

  // Callback when a user designs a custom watch and clicks "Inquire About This Design"
  const handleInquireCustomWatch = (watchDetails: string) => {
    const text = `Hello New Prakash team, I have designed a custom timepiece layout using your online watch customizer:
${watchDetails}

I would love to get a custom assembly consultation and pricing estimate for these selected finishes. Thank you!`;

    setPrefilledInquiryText(text);
    setInquiryTriggerCounter((prev) => prev + 1);
  };

  // Callback when a user selects a repair service in the calculator
  const handleBookService = (serviceDetails: string) => {
    const text = `Hello New Prakash team, I would like to request a repair service slot or pick-up consultation:
- Requested Service: ${serviceDetails}

Please let me know of your availability or estimated repair timeline for this service. Thank you!`;

    setPrefilledInquiryText(text);
    setInquiryTriggerCounter((prev) => prev + 1);
  };

  // Callback to open general inquiry on click
  const handleOpenGeneralInquiry = () => {
    setPrefilledInquiryText('Hello New Prakash team, I would like to get a general product or repair service consultation. Thank you!');
    setInquiryTriggerCounter((prev) => prev + 1);
  };

  // Trigger smooth scroll to catalog
  const handleScrollToCatalog = () => {
    const element = document.getElementById('collection');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Trigger smooth scroll to customizer
  const handleScrollToCustomizer = () => {
    const element = document.getElementById('customizer');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 flex flex-col font-sans antialiased selection:bg-amber-500 selection:text-neutral-950">
      
      {/* Dynamic Navigation Header */}
      <Header onOpenInquiryDrawer={handleOpenGeneralInquiry} />

      {/* Main Sections */}
      <main className="flex-grow">
        
        {/* Hero Banner Section */}
        <Hero 
          onExploreClick={handleScrollToCatalog} 
          onCustomizerClick={handleScrollToCustomizer} 
        />

        {/* Curated Product Catalog Section */}
        <Catalog onInquireProduct={handleInquireProduct} />

        {/* Dynamic Watch Customizer Section */}
        <WatchCustomizer onInquireCustomWatch={handleInquireCustomWatch} />

        {/* Smart Step-by-Step Gift Finder Section */}
        <GiftFinder onInquireProduct={handleInquireProduct} />

        {/* Horology Services & Interactive Estimator Section */}
        <Services onBookService={handleBookService} />

        {/* About Narrative Section */}
        <About />

        {/* Customer Feedback Reviews Section */}
        <Reviews />

        {/* Contact info, physical address details, and Inquiry submit center */}
        <Contact 
          prefilledInquiryText={prefilledInquiryText} 
          onClearPrefilledText={() => setPrefilledInquiryText('')}
          inquiryTriggerCounter={inquiryTriggerCounter}
        />

      </main>

      {/* Footer Area */}
      <footer className="bg-black border-t border-neutral-900 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start border-b border-neutral-900 pb-10 mb-10">
            
            {/* Branding Column */}
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-amber-500" />
                <span className="font-sans font-bold tracking-tight text-lg text-white">
                  New Prakash Watch Co.
                </span>
              </div>
              <p className="text-xs text-neutral-500 max-w-sm leading-relaxed">
                WZ-195, Main Road, P Block, Palam, New Delhi – 110045. Serving local families with authentic brands, luxury wall clocks, strap replacement, and certified watchmaking care for many years.
              </p>
              <div className="flex items-center gap-1 text-[10px] uppercase tracking-widest text-amber-500 font-mono font-bold">
                &ldquo;Every Second Matters. Wear Time with Style.&rdquo;
              </div>
            </div>

            {/* Quick Links Column */}
            <div className="md:col-span-3 space-y-4">
              <h4 className="font-sans font-bold text-xs text-white uppercase tracking-wider">Quick Shortcuts</h4>
              <ul className="space-y-2 text-xs text-neutral-500">
                <li>
                  <a href="#collection" className="hover:text-amber-400 transition-colors">Curated Catalog</a>
                </li>
                <li>
                  <a href="#customizer" className="hover:text-amber-400 transition-colors">Watch Configurator</a>
                </li>
                <li>
                  <a href="#services" className="hover:text-amber-400 transition-colors">Repair Estimates</a>
                </li>
                <li>
                  <a href="#about" className="hover:text-amber-400 transition-colors">Our Store Mission</a>
                </li>
              </ul>
            </div>

            {/* Brand Authorization Stamp */}
            <div className="md:col-span-4 bg-neutral-950/50 border border-neutral-900 p-5 rounded-2xl space-y-3">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-500" />
                <span className="text-xs font-semibold text-white">100% Authorized Local Store</span>
              </div>
              <p className="text-[10px] text-neutral-500 leading-normal">
                New Prakash Watch Co. is an authorized retail dealer and repair service outlet for leading domestic and international quartz and digital watch brands.
              </p>
            </div>

          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center">
            <span className="text-[10px] text-neutral-600 font-mono">
              &copy; {new Date().getFullYear()} New Prakash Watch Co. All rights reserved. Registered Trademark.
            </span>
            <div className="flex items-center gap-6 text-[10px] text-neutral-600 font-mono">
              <span>Delhi, India</span>
              <span>•</span>
              <span>Palam Main Road</span>
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}
