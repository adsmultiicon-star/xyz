import React from 'react';
import Navigation from './Navigation';
import Footer from './Footer';
import { 
  Brain, 
  BarChart3, 
  TestTube, 
  Users, 
  Globe, 
  Zap, 
  Puzzle, 
  Play,
  PauseCircle,
  CheckCircle,
  ArrowRight,
  Target
} from 'lucide-react';

const Features = () => {
  const featureCategories = [
    {
      title: "Strategy Development",
      description: "Build winning algorithms without coding",
      color: "blue",
      features: [
        {
          icon: Brain,
          name: "AI Strategy Builder",
          description: "Create sophisticated trading strategies using our intuitive drag-and-drop interface powered by AI recommendations.",
          benefits: ["No coding required", "AI-powered suggestions", "Visual strategy flow", "Real-time validation"]
        },
        {
          icon: Puzzle,
          name: "Advanced Plugins",
          description: "Enhance your strategies with 100+ technical indicators, custom parameters, and advanced market analysis tools.",
          benefits: ["100+ indicators", "Custom parameters", "Market analysis", "Strategy optimization"]
        },
        {
          icon: Target,
          name: "Risk Management",
          description: "Built-in risk controls including stop-loss, position sizing, portfolio limits, and drawdown protection.",
          benefits: ["Automated stop-loss", "Position sizing", "Portfolio limits", "Drawdown protection"]
        }
      ]
    },
    {
      title: "Testing & Analysis", 
      description: "Validate strategies before risking capital",
      color: "green",
      features: [
        {
          icon: TestTube,
          name: "Advanced Backtesting",
          description: "Test strategies with tick-by-tick data spanning 3+ years. Get detailed performance analytics and optimization insights.",
          benefits: ["3+ years of data", "Tick-by-tick accuracy", "Performance analytics", "Strategy optimization"]
        },
        {
          icon: BarChart3,
          name: "Portfolio Analysis",
          description: "Analyze strategy performance across different market conditions, correlations, and risk-return profiles.",
          benefits: ["Multi-market analysis", "Correlation insights", "Risk-return profiles", "Scenario testing"]
        },
        {
          icon: PauseCircle,
          name: "Paper Trading",
          description: "Practice with virtual money in live market conditions. Perfect your strategies without financial risk.",
          benefits: ["Risk-free practice", "Live market data", "Real-time execution", "Performance tracking"]
        }
      ]
    },
    {
      title: "Live Trading",
      description: "Execute strategies with precision and speed", 
      color: "purple",
      features: [
        {
          icon: Play,
          name: "Auto Trading",
          description: "Connect your broker and let AI execute trades automatically 24/7 with ultra-low latency.",
          benefits: ["24/7 automation", "Ultra-low latency", "Smart order routing", "Real-time monitoring"]
        },
        {
          icon: Globe,
          name: "Multi-Market Access",
          description: "Trade across NSE, BSE, MCX, NCDEX, and international markets with unified portfolio management.",
          benefits: ["20+ exchanges", "Multiple asset classes", "Unified portfolio", "Global opportunities"]
        },
        {
          icon: Zap,
          name: "High-Speed Execution",
          description: "Sub-millisecond order execution with direct market access and intelligent order routing.",
          benefits: ["Sub-ms execution", "Direct market access", "Smart routing", "Price optimization"]
        }
      ]
    },
    {
      title: "Community & Learning",
      description: "Learn and grow with expert traders",
      color: "orange", 
      features: [
        {
          icon: Users,
          name: "Expert Network",
          description: "Connect with 10,000+ professional traders, share strategies, and learn from market experts.",
          benefits: ["10,000+ traders", "Expert insights", "Strategy sharing", "Live discussions"]
        }
      ]
    }
  ];

  const colorVariants = {
    blue: {
      bg: "from-blue-500 to-blue-600",
      light: "from-blue-50 to-blue-100",
      text: "text-blue-600",
      border: "border-blue-200"
    },
    green: {
      bg: "from-green-500 to-green-600", 
      light: "from-green-50 to-green-100",
      text: "text-green-600",
      border: "border-green-200"
    },
    purple: {
      bg: "from-purple-500 to-purple-600",
      light: "from-purple-50 to-purple-100", 
      text: "text-purple-600",
      border: "border-purple-200"
    },
    orange: {
      bg: "from-orange-500 to-orange-600",
      light: "from-orange-50 to-orange-100",
      text: "text-orange-600", 
      border: "border-orange-200"
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            Powerful Features for
            <span className="block text-gradient bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Every Trading Need
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            From strategy building to live execution, discover the comprehensive tools 
            that make MarketMaya the most advanced algorithmic trading platform.
          </p>
          <a
            href="https://terminal.marketmaya.com/auth/register"
            className="inline-flex items-center px-8 py-4 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors btn-hover-scale"
          >
            Try All Features Free
            <ArrowRight className="w-5 h-5 ml-2" />
          </a>
        </div>
      </section>

      {/* Feature Categories */}
      <section className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {featureCategories.map((category, categoryIndex) => (
            <div key={categoryIndex} className={`mb-32 ${categoryIndex % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
              {/* Category Header */}
              <div className="text-center mb-16">
                <div className={`inline-flex items-center px-6 py-3 rounded-full text-sm font-medium mb-6 bg-gradient-to-r ${colorVariants[category.color].light} ${colorVariants[category.color].text} border ${colorVariants[category.color].border}`}>
                  {category.title}
                </div>
                <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">{category.title}</h2>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto">{category.description}</p>
              </div>

              {/* Features Grid */}
              <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8">
                {category.features.map((feature, index) => (
                  <div key={index} className="p-8 bg-white rounded-2xl border border-gray-200 hover:shadow-xl transition-all duration-500 card-hover">
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${colorVariants[category.color].bg} flex items-center justify-center mb-6`}>
                      <feature.icon className="w-8 h-8 text-white" />
                    </div>
                    
                    <h3 className="text-xl font-bold text-gray-900 mb-4">{feature.name}</h3>
                    <p className="text-gray-600 mb-6 leading-relaxed">{feature.description}</p>
                    
                    <div className="space-y-3">
                      {feature.benefits.map((benefit, benefitIndex) => (
                        <div key={benefitIndex} className="flex items-center space-x-3">
                          <CheckCircle className={`w-5 h-5 ${colorVariants[category.color].text}`} />
                          <span className="text-gray-700">{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Ready to Experience All Features?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Start with our free plan and explore every feature without any commitment. 
            Upgrade only when you're ready for live trading.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://terminal.marketmaya.com/auth/register"
              className="px-8 py-4 bg-white text-blue-600 font-bold rounded-xl hover:bg-gray-50 transition-colors btn-hover-scale"
            >
              Start Free Trial
            </a>
            <button className="px-8 py-4 border-2 border-white/30 text-white font-semibold rounded-xl hover:bg-white/10 transition-colors">
              Schedule Demo
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Features;