import React from 'react';
import { Check, Star, Zap, Crown, Shield, ArrowRight } from 'lucide-react';

const Pricing = () => {
  const plans = [
    {
      name: "Free Starter",
      subtitle: "Perfect for Learning",
      price: "₹0",
      period: "Forever",
      description: "Everything you need to start your algorithmic trading journey",
      features: [
        "Build unlimited strategies",
        "3 months historical backtesting",
        "Paper trading (virtual money)",
        "Community access",
        "Basic strategy templates",
        "Email support"
      ],
      limitations: [
        "Live trading not included",
        "Limited historical data"
      ],
      cta: "Start Free",
      popular: false,
      color: "gray"
    },
    {
      name: "Pay Per Success", 
      subtitle: "Pay Only After Profits",
      price: "₹1",
      period: "Per Profitable Trade",
      description: "Revolutionary pricing - pay only when your trades are profitable",
      features: [
        "Everything in Free plan",
        "Live auto trading",
        "3+ years historical data", 
        "Advanced strategy builder",
        "Real-time market data",
        "Priority support",
        "Risk management tools",
        "Portfolio optimization"
      ],
      limitations: [],
      cta: "Start Live Trading",
      popular: true,
      color: "blue",
      badge: "Most Popular"
    },
    {
      name: "Professional",
      subtitle: "For Serious Traders", 
      price: "₹9,999",
      period: "Per Month",
      description: "Advanced features for professional and institutional traders",
      features: [
        "Everything in Pay Per Success",
        "Advanced analytics dashboard", 
        "API access for custom integrations",
        "Dedicated account manager",
        "Custom strategy development",
        "White-label solutions",
        "Priority execution",
        "24/7 phone support"
      ],
      limitations: [],
      cta: "Go Professional",
      popular: false, 
      color: "purple"
    }
  ];

  const comparison = [
    { feature: "Strategy Building", free: true, payper: true, pro: true },
    { feature: "Paper Trading", free: true, payper: true, pro: true },
    { feature: "Community Access", free: true, payper: true, pro: true },
    { feature: "Live Auto Trading", free: false, payper: true, pro: true },
    { feature: "3+ Years Historical Data", free: false, payper: true, pro: true },
    { feature: "Advanced Analytics", free: false, payper: false, pro: true },
    { feature: "API Access", free: false, payper: false, pro: true },
    { feature: "Custom Development", free: false, payper: false, pro: true }
  ];

  const colorVariants = {
    gray: {
      bg: "bg-gray-50",
      border: "border-gray-200",
      button: "bg-gray-600 hover:bg-gray-700",
      accent: "text-gray-600"
    },
    blue: {
      bg: "bg-gradient-to-br from-blue-50 to-cyan-50", 
      border: "border-blue-200 border-2",
      button: "bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700",
      accent: "text-blue-600"
    },
    purple: {
      bg: "bg-purple-50",
      border: "border-purple-200", 
      button: "bg-purple-600 hover:bg-purple-700",
      accent: "text-purple-600"
    }
  };

  return (
    <section className="py-20 lg:py-32 bg-gradient-to-b from-gray-50 to-white" data-testid="pricing-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-20">
          <div className="inline-flex items-center px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-medium mb-6">
            <Star className="w-4 h-4 mr-2" />
            Transparent, Fair Pricing
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            First Trade, Then Pay
            <span className="block text-gradient bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
              No Upfront Costs
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Unlike traditional platforms that charge hefty license fees upfront, we believe in 
            proving our value first. Pay only when you succeed.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid lg:grid-cols-3 gap-8 lg:gap-10 mb-20">
          {plans.map((plan, index) => (
            <div 
              key={index}
              className={`relative p-8 lg:p-10 rounded-3xl border transition-all duration-500 hover:shadow-2xl ${colorVariants[plan.color].bg} ${colorVariants[plan.color].border} ${
                plan.popular ? 'lg:-mt-4 lg:mb-4 shadow-xl' : ''
              }`}
              data-testid={`pricing-plan-${index}`}
            >
              {plan.badge && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="px-6 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-bold rounded-full text-sm shadow-lg">
                    {plan.badge}
                  </div>
                </div>
              )}

              {/* Header */}
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                <p className={`text-sm font-medium mb-4 ${colorVariants[plan.color].accent}`}>
                  {plan.subtitle}
                </p>
                
                <div className="mb-4">
                  <span className="text-4xl lg:text-5xl font-bold text-gray-900">{plan.price}</span>
                  <span className="text-gray-600 ml-2">/{plan.period}</span>
                </div>
                
                <p className="text-gray-600 leading-relaxed">{plan.description}</p>
              </div>

              {/* Features */}
              <div className="space-y-4 mb-8">
                {plan.features.map((feature, idx) => (
                  <div key={idx} className="flex items-start space-x-3">
                    <Check className={`w-5 h-5 mt-0.5 flex-shrink-0 ${colorVariants[plan.color].accent}`} />
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
                
                {plan.limitations.length > 0 && (
                  <div className="pt-4 border-t border-gray-200">
                    {plan.limitations.map((limitation, idx) => (
                      <div key={idx} className="flex items-start space-x-3 text-gray-500">
                        <div className="w-5 h-5 mt-0.5 flex-shrink-0 text-red-400">×</div>
                        <span className="text-sm">{limitation}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* CTA Button */}
              <a
                href="https://terminal.marketmaya.com/auth/register"
                className={`w-full py-4 px-6 text-white font-semibold rounded-xl transition-all duration-300 text-center block btn-hover-scale ${colorVariants[plan.color].button}`}
                data-testid={`pricing-cta-${index}`}
              >
                {plan.cta}
              </a>

              {plan.popular && (
                <div className="mt-4 text-center">
                  <div className="inline-flex items-center space-x-1 text-sm text-blue-600">
                    <Shield className="w-4 h-4" />
                    <span>30-day money-back guarantee</span>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Feature Comparison Table */}
        <div className="mb-20">
          <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 text-center mb-12">
            Detailed Feature Comparison
          </h3>
          
          <div className="overflow-x-auto">
            <table className="w-full bg-white rounded-2xl border border-gray-200 overflow-hidden">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Features</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">Free Starter</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">Pay Per Success</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">Professional</th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((item, index) => (
                  <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">{item.feature}</td>
                    <td className="px-6 py-4 text-center">
                      {item.free ? (
                        <Check className="w-5 h-5 text-green-600 mx-auto" />
                      ) : (
                        <span className="text-red-400">×</span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-center">
                      {item.payper ? (
                        <Check className="w-5 h-5 text-green-600 mx-auto" />
                      ) : (
                        <span className="text-red-400">×</span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-center">
                      {item.pro ? (
                        <Check className="w-5 h-5 text-green-600 mx-auto" />
                      ) : (
                        <span className="text-red-400">×</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center">
          <div className="inline-block p-8 bg-gradient-to-r from-green-600 to-blue-600 rounded-3xl text-white max-w-4xl">
            <Zap className="w-12 h-12 mx-auto mb-4 text-green-200" />
            <h3 className="text-2xl lg:text-3xl font-bold mb-4">
              Ready to Start Your Success Story?
            </h3>
            <p className="text-green-100 mb-6 text-lg max-w-2xl mx-auto">
              Join thousands of traders who chose the smarter way to trade. Start with zero risk, 
              scale with confidence.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="https://terminal.marketmaya.com/auth/register"
                className="px-8 py-4 bg-white text-green-600 font-bold rounded-xl hover:bg-gray-50 transition-colors btn-hover-scale flex items-center space-x-2"
                data-testid="pricing-final-cta-button"
              >
                <span>Start Free Today</span>
                <ArrowRight className="w-5 h-5" />
              </a>
              <button className="px-8 py-4 border-2 border-white/30 text-white font-semibold rounded-xl hover:bg-white/10 transition-colors">
                Talk to Sales
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Pricing;