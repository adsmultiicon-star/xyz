import React, { useState } from 'react';
import { 
  GraduationCap, 
  TrendingUp, 
  BookOpen, 
  Target, 
  Zap, 
  BarChart3,
  ArrowRight,
  CheckCircle 
} from 'lucide-react';

const AudiencePaths = () => {
  const [activeTab, setActiveTab] = useState('beginner');

  const audiences = {
    beginner: {
      title: "New to Trading?",
      subtitle: "Start Your Journey Right",
      description: "Perfect for beginners who want to learn algorithmic trading without the complexity",
      icon: GraduationCap,
      color: "green",
      features: [
        "Pre-built strategy templates",
        "Educational resources & tutorials", 
        "Paper trading to practice risk-free",
        "Step-by-step guided setup",
        "Community support from experts",
        "No coding knowledge required"
      ],
      benefits: [
        "Learn without losing money",
        "Build confidence gradually", 
        "Avoid common beginner mistakes",
        "Get mentored by professionals"
      ],
      cta: "Start Learning Free",
      image: "https://images.unsplash.com/photo-1600880292089-90a7e086ee0c"
    },
    advanced: {
      title: "Experienced Trader?",
      subtitle: "Scale Your Success",
      description: "Advanced tools and features for professional traders who demand precision and speed",
      icon: Target,
      color: "blue", 
      features: [
        "Advanced strategy builder with custom indicators",
        "Multi-timeframe backtesting",
        "Portfolio optimization tools",
        "API access for custom integrations",
        "Ultra-low latency execution",
        "Risk management frameworks"
      ],
      benefits: [
        "Automate complex strategies",
        "Scale trading operations",
        "Reduce execution time",
        "Professional-grade analytics"
      ],
      cta: "Upgrade Your Trading",
      image: "https://images.pexels.com/photos/8204311/pexels-photo-8204311.jpeg"
    }
  };

  const pathways = [
    {
      step: 1,
      title: "Choose Your Path",
      description: "Whether you're a beginner or pro, we have the right tools for you"
    },
    {
      step: 2, 
      title: "Build & Test",
      description: "Create strategies using our intuitive builder and test with historical data"
    },
    {
      step: 3,
      title: "Paper Trade",
      description: "Practice with virtual money in real market conditions"
    },
    {
      step: 4,
      title: "Go Live",
      description: "Deploy your proven strategies with real money when you're ready"
    }
  ];

  const currentAudience = audiences[activeTab];

  return (
    <section className="py-20 lg:py-32 bg-gradient-to-b from-gray-50 to-white" data-testid="audience-paths-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-20">
          <div className="inline-flex items-center px-4 py-2 bg-purple-100 text-purple-700 rounded-full text-sm font-medium mb-6">
            <Target className="w-4 h-4 mr-2" />
            Designed for Every Trading Level
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Your Success Path Starts
            <span className="block text-gradient bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Exactly Where You Are
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Whether you're taking your first steps in trading or you're a seasoned professional, 
            MarketMaya adapts to your experience level and goals.
          </p>
        </div>

        {/* Tab Selector */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex p-2 bg-gray-100 rounded-2xl">
            {Object.entries(audiences).map(([key, audience]) => {
              const IconComponent = audience.icon;
              return (
                <button
                  key={key}
                  onClick={() => setActiveTab(key)}
                  className={`flex items-center space-x-3 px-8 py-4 rounded-xl font-semibold transition-all duration-300 ${
                    activeTab === key
                      ? 'bg-white text-gray-900 shadow-md'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                  data-testid={`tab-${key}`}
                >
                  <IconComponent className="w-5 h-5" />
                  <span>{key === 'beginner' ? 'Beginner Trader' : 'Advanced Trader'}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Content Area */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20">
          
          {/* Left: Content */}
          <div className="space-y-8">
            <div>
              <div className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-medium mb-4 ${
                currentAudience.color === 'green' 
                  ? 'bg-green-100 text-green-700'
                  : 'bg-blue-100 text-blue-700'
              }`}>
                <currentAudience.icon className="w-4 h-4 mr-2" />
                {currentAudience.title}
              </div>
              <h3 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                {currentAudience.subtitle}
              </h3>
              <p className="text-xl text-gray-600 leading-relaxed">
                {currentAudience.description}
              </p>
            </div>

            {/* Features Grid */}
            <div className="grid md:grid-cols-2 gap-4">
              {currentAudience.features.map((feature, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <CheckCircle className={`w-5 h-5 mt-0.5 flex-shrink-0 ${
                    currentAudience.color === 'green' ? 'text-green-600' : 'text-blue-600'
                  }`} />
                  <span className="text-gray-700">{feature}</span>
                </div>
              ))}
            </div>

            {/* Benefits */}
            <div className={`p-6 rounded-2xl ${
              currentAudience.color === 'green' 
                ? 'bg-green-50 border border-green-200'
                : 'bg-blue-50 border border-blue-200'
            }`}>
              <h4 className="font-semibold text-gray-900 mb-4">Key Benefits:</h4>
              <div className="space-y-2">
                {currentAudience.benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <div className={`w-1.5 h-1.5 rounded-full ${
                      currentAudience.color === 'green' ? 'bg-green-600' : 'bg-blue-600'
                    }`}></div>
                    <span className="text-gray-700">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA Button */}
            <div>
              <a
                href="https://terminal.marketmaya.com/auth/register"
                className={`inline-flex items-center space-x-2 px-8 py-4 font-semibold rounded-xl transition-all duration-300 btn-hover-scale ${
                  currentAudience.color === 'green'
                    ? 'bg-gradient-to-r from-green-600 to-green-700 text-white hover:from-green-700 hover:to-green-800'
                    : 'bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:from-blue-700 hover:to-blue-800'
                }`}
                data-testid={`audience-cta-${activeTab}`}
              >
                <span className="text-lg">{currentAudience.cta}</span>
                <ArrowRight className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Right: Image */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-3xl shadow-2xl">
              <img
                src={currentAudience.image}
                alt={`${activeTab} trader workspace`}
                className="w-full h-64 lg:h-96 object-cover"
              />
              <div className={`absolute inset-0 bg-gradient-to-t ${
                currentAudience.color === 'green'
                  ? 'from-green-600/20 to-transparent'
                  : 'from-blue-600/20 to-transparent'
              }`}></div>
            </div>

            {/* Floating Stats */}
            <div className="absolute -bottom-8 -left-8 p-4 bg-white rounded-2xl shadow-xl border border-gray-200">
              <div className={`text-3xl font-bold ${
                currentAudience.color === 'green' ? 'text-green-600' : 'text-blue-600'
              }`}>
                {activeTab === 'beginner' ? '30 Days' : '< 1ms'}
              </div>
              <div className="text-sm text-gray-600">
                {activeTab === 'beginner' ? 'To Profitability' : 'Execution Speed'}
              </div>
            </div>
          </div>
        </div>

        {/* Success Pathway */}
        <div className="text-center">
          <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-12">
            Your 4-Step Success Journey
          </h3>
          
          <div className="grid md:grid-cols-4 gap-8">
            {pathways.map((pathway, index) => (
              <div key={index} className="relative">
                {/* Step Number */}
                <div className="relative z-10 w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold text-xl rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                  {pathway.step}
                </div>
                
                {/* Connector Line */}
                {index < pathways.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-1/2 w-full h-0.5 bg-gradient-to-r from-blue-300 to-purple-300 z-0"></div>
                )}
                
                {/* Content */}
                <h4 className="text-lg font-semibold text-gray-900 mb-2">{pathway.title}</h4>
                <p className="text-gray-600 text-sm">{pathway.description}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default AudiencePaths;