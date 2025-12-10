import React from 'react';
import { 
  Zap, 
  DollarSign, 
  Globe, 
  TrendingUp, 
  Shield, 
  Clock,
  CheckCircle,
  Star 
} from 'lucide-react';

const CompetitiveAdvantages = () => {
  const advantages = [
    {
      icon: DollarSign,
      title: "First Trade, Then Pay",
      subtitle: "Revolutionary Pricing Model",
      description: "No upfront costs, no subscriptions, no license fees. Pay only after you make profitable trades.",
      features: ["Zero setup costs", "No monthly fees", "Success-based pricing", "Cancel anytime"],
      highlight: true,
      color: "green",
      stats: "Save ₹50,000+ annually"
    },
    {
      icon: Zap,
      title: "Ultra-Low Latency Trading",
      subtitle: "Millisecond Execution",
      description: "Lightning-fast order execution with optimized routing through high-speed trading servers.",
      features: ["Sub-millisecond latency", "Direct market access", "Smart order routing", "99.9% uptime"],
      highlight: false,
      color: "yellow",
      stats: "10x faster execution"
    },
    {
      icon: Globe,
      title: "Global Market Access",
      subtitle: "Trade Anywhere, Anytime",
      description: "Access stocks, futures, options, commodities, and forex across major global exchanges.",
      features: ["20+ exchanges", "Multiple asset classes", "Real-time data feeds", "Cross-market strategies"],
      highlight: false,
      color: "blue",
      stats: "100+ markets"
    },
    {
      icon: TrendingUp,
      title: "AI-Powered Intelligence",
      subtitle: "Next-Gen Trading Technology",
      description: "Advanced AI algorithms that adapt to market conditions and optimize your trading performance.",
      features: ["Machine learning", "Pattern recognition", "Risk optimization", "Predictive analytics"],
      highlight: true,
      color: "purple",
      stats: "85% win rate improvement"
    }
  ];

  const brokerIntegrations = [
    "Zerodha", "Angel One", "Upstox", "5paisa", "ICICI Direct", "HDFC Securities"
  ];

  const colorVariants = {
    green: {
      bg: "from-green-500 to-emerald-600",
      light: "from-green-50 to-emerald-50",
      border: "border-green-200",
      text: "text-green-700"
    },
    yellow: {
      bg: "from-yellow-400 to-orange-500",
      light: "from-yellow-50 to-orange-50",
      border: "border-yellow-200",
      text: "text-yellow-700"
    },
    blue: {
      bg: "from-blue-500 to-cyan-600",
      light: "from-blue-50 to-cyan-50",
      border: "border-blue-200",
      text: "text-blue-700"
    },
    purple: {
      bg: "from-purple-500 to-violet-600",
      light: "from-purple-50 to-violet-50",
      border: "border-purple-200",
      text: "text-purple-700"
    }
  };

  return (
    <section className="py-20 lg:py-32 bg-gradient-to-b from-gray-50 to-white" data-testid="competitive-advantages-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-20">
          <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 rounded-full text-sm font-medium mb-6">
            <Star className="w-4 h-4 mr-2" />
            Why MarketMaya Leads the Industry
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Competitive Advantages That
            <span className="block text-gradient bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Set Us Apart
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            While others charge upfront, we prove our value first. Discover why 10,000+ traders 
            choose MarketMaya over traditional platforms.
          </p>
        </div>

        {/* Advantages Grid */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 mb-20">
          {advantages.map((advantage, index) => (
            <div 
              key={index}
              className={`relative p-8 lg:p-10 rounded-3xl border-2 transition-all duration-500 hover:shadow-2xl card-hover ${
                advantage.highlight 
                  ? `bg-gradient-to-br ${colorVariants[advantage.color].light} ${colorVariants[advantage.color].border} border-opacity-50`
                  : 'bg-white border-gray-200 hover:border-gray-300'
              }`}
              data-testid={`advantage-card-${index}`}
            >
              {advantage.highlight && (
                <div className="absolute -top-3 -right-3 px-4 py-2 bg-gradient-to-r from-orange-400 to-red-500 text-white text-sm font-bold rounded-full shadow-lg">
                  Most Popular
                </div>
              )}

              {/* Icon and Stats */}
              <div className="flex items-start justify-between mb-6">
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-r ${colorVariants[advantage.color].bg} shadow-lg`}>
                  <advantage.icon className="w-8 h-8 text-white" />
                </div>
                <div className={`text-right px-3 py-1 rounded-full text-sm font-semibold ${colorVariants[advantage.color].text} bg-white/80`}>
                  {advantage.stats}
                </div>
              </div>

              {/* Content */}
              <div className="mb-6">
                <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
                  {advantage.title}
                </h3>
                <p className={`text-sm font-medium mb-4 ${colorVariants[advantage.color].text}`}>
                  {advantage.subtitle}
                </p>
                <p className="text-gray-600 leading-relaxed mb-6">
                  {advantage.description}
                </p>
              </div>

              {/* Features List */}
              <div className="grid grid-cols-2 gap-3">
                {advantage.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center space-x-2">
                    <CheckCircle className={`w-4 h-4 ${colorVariants[advantage.color].text}`} />
                    <span className="text-sm text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Broker Integrations */}
        <div className="text-center mb-16">
          <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-8">
            Seamlessly Integrated with Top Brokers
          </h3>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Connect your existing broker account via secure API integration for live trading
          </p>
          
          <div className="flex flex-wrap items-center justify-center gap-6 lg:gap-12 mb-8">
            {brokerIntegrations.map((broker, index) => (
              <div 
                key={index}
                className="px-6 py-4 bg-white rounded-xl border border-gray-200 hover:border-blue-300 hover:shadow-md transition-all duration-300 font-semibold text-gray-700"
              >
                {broker}
              </div>
            ))}
          </div>
          
          <p className="text-sm text-gray-500">
            + 15 more brokers supported. <a href="#" className="text-blue-600 hover:underline">View all integrations</a>
          </p>
        </div>

        {/* Bottom CTA Section */}
        <div className="text-center">
          <div className="inline-block p-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl text-white max-w-4xl">
            <Shield className="w-12 h-12 mx-auto mb-4 text-blue-200" />
            <h3 className="text-2xl lg:text-3xl font-bold mb-4">
              Risk-Free Trading Starts Today
            </h3>
            <p className="text-blue-100 mb-6 text-lg max-w-2xl mx-auto">
              Join thousands of successful traders who chose MarketMaya's revolutionary approach. 
              Start with paper trading, then scale to live markets.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="https://terminal.marketmaya.com/auth/register"
                className="px-8 py-4 bg-white text-blue-600 font-bold rounded-xl hover:bg-gray-50 transition-colors btn-hover-scale"
                data-testid="advantages-cta-button"
              >
                Start Free Trial
              </a>
              <button className="px-8 py-4 border-2 border-white/30 text-white font-semibold rounded-xl hover:bg-white/10 transition-colors">
                Compare Plans
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default CompetitiveAdvantages;