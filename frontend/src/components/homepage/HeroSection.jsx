import React, { useState, useEffect } from 'react';
import { ArrowRight, Play, TrendingUp, Users, Zap } from 'lucide-react';

const HeroSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [currentStat, setCurrentStat] = useState(0);

  const stats = [
    { value: "10,000+", label: "Active Traders" },
    { value: "₹50Cr+", label: "Daily Volume" },
    { value: "99.9%", label: "Uptime" }
  ];

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setCurrentStat((prev) => (prev + 1) % stats.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden" data-testid="hero-section">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900"></div>
        <img
          src="https://images.unsplash.com/photo-1748439435495-722cc1728b7e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NjZ8MHwxfHNlYXJjaHwxfHxmaW50ZWNoJTIwZGFzaGJvYXJkfGVufDB8fHx8MTc1ODkwMTcwOXww&ixlib=rb-4.1.0&q=85"
          alt="Trading Dashboard Background"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Animated particles */}
      <div className="absolute inset-0 z-10">
        <div className="absolute top-20 left-10 w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
        <div className="absolute top-32 right-20 w-1 h-1 bg-green-400 rounded-full animate-ping"></div>
        <div className="absolute bottom-40 left-20 w-1.5 h-1.5 bg-yellow-400 rounded-full animate-pulse delay-100"></div>
        <div className="absolute bottom-60 right-32 w-1 h-1 bg-purple-400 rounded-full animate-ping delay-200"></div>
      </div>

      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 text-center">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          
          {/* Badge */}
          <div className="inline-flex items-center px-4 py-2 bg-blue-600/20 backdrop-blur-sm border border-blue-400/30 rounded-full text-blue-200 text-sm font-medium mb-8 animate-pulse">
            <TrendingUp className="w-4 h-4 mr-2" />
            India's #1 Algorithmic Trading Platform
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight" data-testid="hero-headline">
            Trade Smarter with
            <span className="block text-gradient bg-gradient-to-r from-blue-400 via-purple-400 to-green-400 bg-clip-text text-transparent">
              AI-Powered Algorithms
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-4xl mx-auto leading-relaxed" data-testid="hero-subheadline">
            Build, backtest, and automate winning trading strategies with precision. 
            <span className="text-green-400 font-semibold"> First Trade, Then Pay</span> - No upfront costs, No subscriptions.
          </p>

          {/* Key Benefits */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-8 mb-10 text-gray-200">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              <span className="text-lg">Build Unlimited Strategies</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
              <span className="text-lg">3+ Years Historical Data</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
              <span className="text-lg">Live Auto Trading</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <a
              href="https://terminal.marketmaya.com/auth/register"
              className="group px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-300 flex items-center space-x-2 shadow-lg hover:shadow-xl btn-hover-scale"
              data-testid="primary-cta-button"
            >
              <span className="text-lg">Start Trading Free</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <button className="group px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-xl border border-white/20 hover:bg-white/20 transition-all duration-300 flex items-center space-x-2">
              <Play className="w-5 h-5" />
              <span className="text-lg">Watch Demo</span>
            </button>
          </div>

          {/* Dynamic Stats */}
          <div className="inline-block">
            <div className="flex items-center justify-center space-x-2 px-6 py-3 bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
              <Users className="w-5 h-5 text-blue-400" />
              <span className="text-white font-semibold text-lg">
                {stats[currentStat].value}
              </span>
              <span className="text-gray-300">
                {stats[currentStat].label}
              </span>
            </div>
          </div>

        </div>

        {/* Trust Indicators */}
        <div className={`mt-16 transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <p className="text-gray-400 text-sm mb-6">Trusted by traders from</p>
          <div className="flex flex-wrap items-center justify-center gap-8 opacity-70">
            <div className="text-white font-semibold">NSE</div>
            <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
            <div className="text-white font-semibold">BSE</div>
            <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
            <div className="text-white font-semibold">MCX</div>
            <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
            <div className="text-white font-semibold">NCDEX</div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/50 rounded-full mt-2 animate-bounce"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;