import React from 'react';
import { ArrowRight, CheckCircle, Star, Zap, Shield, Users } from 'lucide-react';

const FinalCTA = () => {
  const guarantees = [
    {
      icon: Shield,
      title: "Risk-Free Start",
      description: "Begin with paper trading - no money at risk"
    },
    {
      icon: Star,
      title: "Success-Based Pricing", 
      description: "Pay only ₹1 per profitable trade"
    },
    {
      icon: Users,
      title: "Expert Community",
      description: "Learn from 10,000+ successful traders"
    }
  ];

  const urgencyReasons = [
    "Markets are moving faster than ever - automation is no longer optional",
    "Top traders are already using AI - don't get left behind", 
    "Every day of manual trading is potential profit lost",
    "Our community is growing - join while mentorship is still accessible"
  ];

  return (
    <section className="py-20 lg:py-32 bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 relative overflow-hidden" data-testid="final-cta-section">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-10 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-green-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main CTA Content */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-6 py-3 bg-green-500/20 backdrop-blur-sm border border-green-400/30 rounded-full text-green-300 text-sm font-medium mb-8 animate-pulse">
            <Zap className="w-5 h-5 mr-2" />
            Limited Time: Free Advanced Features for New Users
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-8 leading-tight">
            Your Trading Revolution
            <span className="block text-gradient bg-gradient-to-r from-green-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              Starts Right Now
            </span>
          </h2>

          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-4xl mx-auto leading-relaxed">
            Join thousands of traders who've transformed their results with MarketMaya. 
            <span className="text-green-400 font-semibold"> Start free, scale fast, pay only for success.</span>
          </p>

          {/* Urgency Reasons */}
          <div className="grid md:grid-cols-2 gap-6 mb-12 max-w-4xl mx-auto">
            {urgencyReasons.map((reason, index) => (
              <div key={index} className="flex items-start space-x-3 text-left">
                <div className="w-6 h-6 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <CheckCircle className="w-4 h-4 text-white" />
                </div>
                <span className="text-gray-300 leading-relaxed">{reason}</span>
              </div>
            ))}
          </div>

          {/* Primary CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-12">
            <a
              href="https://terminal.marketmaya.com/auth/register"
              className="group px-12 py-5 bg-gradient-to-r from-green-500 to-blue-500 text-white font-bold text-xl rounded-2xl hover:from-green-600 hover:to-blue-600 transition-all duration-300 shadow-2xl hover:shadow-green-500/25 btn-hover-scale flex items-center space-x-3"
              data-testid="final-cta-primary-button"
            >
              <span>Start Trading Free</span>
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </a>
            
            <button className="px-12 py-5 bg-white/10 backdrop-blur-sm text-white font-bold text-xl rounded-2xl border-2 border-white/20 hover:bg-white/20 transition-all duration-300 flex items-center space-x-3">
              <span>Watch Live Demo</span>
            </button>
          </div>
        </div>

        {/* Guarantees */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {guarantees.map((guarantee, index) => (
            <div key={index} className="text-center p-8 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:bg-white/10 transition-all duration-300">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <guarantee.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">{guarantee.title}</h3>
              <p className="text-gray-300 leading-relaxed">{guarantee.description}</p>
            </div>
          ))}
        </div>

        {/* Social Proof Bar */}
        <div className="text-center">
          <div className="inline-flex flex-col lg:flex-row items-center gap-8 p-8 bg-white/5 backdrop-blur-sm rounded-3xl border border-white/10 max-w-5xl">
            <div className="flex items-center space-x-8">
              {/* Avatars */}
              <div className="flex -space-x-4">
                {[
                  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&h=60&fit=crop&crop=face',
                  'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=60&h=60&fit=crop&crop=face', 
                  'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=60&h=60&fit=crop&crop=face',
                  'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=60&h=60&fit=crop&crop=face'
                ].map((avatar, index) => (
                  <img
                    key={index}
                    src={avatar}
                    alt={`Trader ${index + 1}`}
                    className="w-12 h-12 rounded-full border-2 border-white/20 object-cover"
                  />
                ))}
                <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-blue-500 rounded-full border-2 border-white/20 flex items-center justify-center text-white font-semibold text-sm">
                  +10K
                </div>
              </div>

              {/* Stats */}
              <div className="text-left">
                <div className="text-2xl font-bold text-white">10,000+ Traders</div>
                <div className="text-gray-300">Already transformed their trading</div>
              </div>
            </div>

            <div className="flex-grow text-left lg:text-right">
              <div className="flex flex-col sm:flex-row lg:justify-end items-center gap-6">
                <div className="text-center lg:text-right">
                  <div className="text-3xl font-bold text-green-400">₹50Cr+</div>
                  <div className="text-gray-300 text-sm">Daily Trading Volume</div>
                </div>
                <div className="text-center lg:text-right">
                  <div className="flex items-center justify-center lg:justify-end space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <div className="text-gray-300 text-sm">4.9/5 Rating</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Final Message */}
        <div className="text-center mt-16">
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Don't let another day pass trading manually. The future of trading is algorithmic, 
            and that future is available to you right now. 
            <span className="text-white font-semibold"> Start free today.</span>
          </p>
        </div>

      </div>
    </section>
  );
};

export default FinalCTA;