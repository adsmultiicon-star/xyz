import React from 'react';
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
  ArrowRight 
} from 'lucide-react';

const KeyFeatures = () => {
  const features = [
    {
      icon: Brain,
      title: "AI Strategy Builder",
      description: "Create winning strategies with AI-powered tools and pre-built templates",
      benefit: "Build strategies 10x faster",
      color: "blue",
      image: "https://images.unsplash.com/photo-1640694514279-090bb1b09ee9"
    },
    {
      icon: BarChart3,
      title: "Smart Portfolio Baskets",
      description: "Combine multiple strategies and manage risk across different instruments",
      benefit: "Diversify with one click",
      color: "green",
      image: "https://images.pexels.com/photos/8204311/pexels-photo-8204311.jpeg"
    },
    {
      icon: TestTube,
      title: "Advanced Backtesting",
      description: "Test strategies with 3+ years of historical data and detailed analytics",
      benefit: "Validate before you invest",
      color: "purple",
      image: "https://images.pexels.com/photos/5831706/pexels-photo-5831706.jpeg"
    },
    {
      icon: Users,
      title: "Trading Community",
      description: "Learn from experts, share strategies, and follow top performers",
      benefit: "Learn from the best traders",
      color: "orange",
      image: "https://images.unsplash.com/photo-1600880292089-90a7e086ee0c"
    },
    {
      icon: Globe,
      title: "Global Markets",
      description: "Access stocks, futures, options, commodities, and forex in one platform",
      benefit: "Trade any instrument globally",
      color: "teal",
      image: "https://images.pexels.com/photos/6802049/pexels-photo-6802049.jpeg"
    },
    {
      icon: Zap,
      title: "Ultra-Low Latency",
      description: "Lightning-fast execution with optimized order routing for best prices",
      benefit: "Execute trades in milliseconds",
      color: "yellow",
      image: "https://images.unsplash.com/photo-1569025743873-ea3a9ade89f9"
    },
    {
      icon: Puzzle,
      title: "Advanced Plugins",
      description: "Enhance strategies with technical indicators and custom parameters",
      benefit: "Unlimited customization options",
      color: "indigo",
      image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf"
    },
    {
      icon: Play,
      title: "Live Auto Trading",
      description: "Connect your broker and let AI execute trades automatically 24/7",
      benefit: "Never miss an opportunity",
      color: "red",
      image: "https://images.pexels.com/photos/8204311/pexels-photo-8204311.jpeg"
    },
    {
      icon: PauseCircle,
      title: "Paper Trading",
      description: "Practice with virtual money in real market conditions risk-free",
      benefit: "Learn without losing money",
      color: "gray",
      image: "https://images.unsplash.com/photo-1640694514279-090bb1b09ee9"
    }
  ];

  const colorVariants = {
    blue: "from-blue-500 to-blue-600",
    green: "from-green-500 to-green-600",
    purple: "from-purple-500 to-purple-600",
    orange: "from-orange-500 to-orange-600",
    teal: "from-teal-500 to-teal-600",
    yellow: "from-yellow-500 to-yellow-600",
    indigo: "from-indigo-500 to-indigo-600",
    red: "from-red-500 to-red-600",
    gray: "from-gray-500 to-gray-600"
  };

  return (
    <section className="py-20 lg:py-32 bg-white" data-testid="key-features-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-20">
          <div className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-6">
            <Brain className="w-4 h-4 mr-2" />
            Powerful Features for Every Trader
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Everything You Need to
            <span className="block text-gradient bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Dominate the Markets
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From strategy building to live execution, MarketMaya provides all the tools 
            professional traders need to succeed in today's markets.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="group relative p-8 bg-white rounded-2xl border border-gray-200 hover:border-gray-300 hover:shadow-xl transition-all duration-500 card-hover"
              data-testid={`feature-card-${index}`}
            >
              {/* Feature Icon */}
              <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-r ${colorVariants[feature.color]} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="w-8 h-8 text-white" />
              </div>

              {/* Content */}
              <h3 className="text-xl lg:text-2xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors">
                {feature.title}
              </h3>
              <p className="text-gray-600 mb-4 leading-relaxed">
                {feature.description}
              </p>

              {/* Benefit Badge */}
              <div className="inline-flex items-center px-3 py-1.5 bg-green-50 text-green-700 rounded-full text-sm font-medium mb-6">
                <div className="w-1.5 h-1.5 bg-green-500 rounded-full mr-2"></div>
                {feature.benefit}
              </div>

              {/* Learn More Link */}
              <div className="flex items-center text-blue-600 font-medium group-hover:text-blue-700 transition-colors">
                <span>Learn More</span>
                <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </div>

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 to-purple-600/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="mt-20 text-center">
          <div className="inline-flex flex-col lg:flex-row items-center gap-8 p-8 bg-gradient-to-r from-gray-50 to-blue-50 rounded-3xl border border-gray-200">
            <div className="text-left">
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                See All Features in Action
              </h3>
              <p className="text-gray-600 mb-4">
                Watch our comprehensive demo to see how MarketMaya can transform your trading
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <button className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2">
                  <Play className="w-5 h-5" />
                  <span>Watch Demo</span>
                </button>
                <a
                  href="/features"
                  className="px-6 py-3 text-blue-600 font-semibold border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors text-center"
                  data-testid="view-all-features-button"
                >
                  View All Features
                </a>
              </div>
            </div>
            <div className="flex-shrink-0">
              <img
                src="https://images.unsplash.com/photo-1640694514279-090bb1b09ee9"
                alt="Trading Platform Demo"
                className="w-48 h-32 lg:w-64 lg:h-40 object-cover rounded-xl shadow-lg"
              />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default KeyFeatures;