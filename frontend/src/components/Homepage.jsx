import React, { useState, useEffect } from 'react';
import Navigation from './Navigation';
import HeroSection from './homepage/HeroSection';
import ProblemSolution from './homepage/ProblemSolution';
import KeyFeatures from './homepage/KeyFeatures';
import CompetitiveAdvantages from './homepage/CompetitiveAdvantages';
import SocialProof from './homepage/SocialProof';
import AudiencePaths from './homepage/AudiencePaths';
import Community from './homepage/Community';
import Pricing from './homepage/Pricing';
import FAQ from './homepage/FAQ';
import FinalCTA from './homepage/FinalCTA';
import Footer from './Footer';

const Homepage = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <div className={`min-h-screen transition-opacity duration-1000 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
      <Navigation />
      <HeroSection />
      <ProblemSolution />
      <KeyFeatures />
      <CompetitiveAdvantages />
      <SocialProof />
      <AudiencePaths />
      <Community />
      <Pricing />
      <FAQ />
      <FinalCTA />
      <Footer />
    </div>
  );
};

export default Homepage;