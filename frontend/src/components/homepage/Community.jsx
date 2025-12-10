import React from 'react';
import { Users, TrendingUp, Share2, MessageCircle, Award, Eye, Heart } from 'lucide-react';

const Community = () => {
  const communityFeatures = [
    {
      icon: Users,
      title: "Expert Trader Network",
      description: "Connect with 10,000+ professional traders and learn from their strategies",
      image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf",
      stats: "500+ Experts"
    },
    {
      icon: TrendingUp,
      title: "Strategy Marketplace", 
      description: "Browse, filter, and follow proven strategies from top-performing traders",
      image: "https://images.pexels.com/photos/5831706/pexels-photo-5831706.jpeg",
      stats: "2,500+ Strategies"
    },
    {
      icon: Share2,
      title: "Collaborative Trading",
      description: "Share your strategies, get feedback, and collaborate with the community",
      image: "https://images.pexels.com/photos/6802049/pexels-photo-6802049.jpeg",
      stats: "1,000+ Daily Posts"
    }
  ];

  const topTraders = [
    {
      name: "Vikash Kumar",
      title: "Algo Trading Specialist", 
      location: "Mumbai",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
      winRate: "87%",
      followers: "2.3K",
      strategies: 15,
      verified: true
    },
    {
      name: "Anita Singh",
      title: "Quantitative Analyst",
      location: "Bangalore", 
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face",
      winRate: "82%",
      followers: "1.8K", 
      strategies: 12,
      verified: true
    },
    {
      name: "Rohit Mehta",
      title: "Swing Trading Expert",
      location: "Delhi",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
      winRate: "79%", 
      followers: "1.5K",
      strategies: 8,
      verified: true
    }
  ];

  const recentStrategies = [
    {
      title: "NIFTY Momentum Scalper",
      author: "Vikash Kumar",
      performance: "+45%",
      period: "Last 3 months",
      followers: 234,
      type: "Intraday"
    },
    {
      title: "Bank Nifty Options Strategy", 
      author: "Anita Singh",
      performance: "+38%",
      period: "Last 6 months",
      followers: 189,
      type: "Options"
    },
    {
      title: "Multi-Cap Swing Trading",
      author: "Rohit Mehta", 
      performance: "+52%",
      period: "Last 1 year",
      followers: 156,
      type: "Swing"
    }
  ];

  return (
    <section className="py-20 lg:py-32 bg-white" data-testid="community-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-20">
          <div className="inline-flex items-center px-4 py-2 bg-orange-100 text-orange-700 rounded-full text-sm font-medium mb-6">
            <Users className="w-4 h-4 mr-2" />
            Join India's Largest Trading Community
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Learn, Share & Grow with
            <span className="block text-gradient bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
              Expert Traders
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Connect with passionate traders, discover winning strategies, and accelerate your 
            trading journey with collective wisdom from our thriving community.
          </p>
        </div>

        {/* Community Features */}
        <div className="grid lg:grid-cols-3 gap-8 lg:gap-12 mb-20">
          {communityFeatures.map((feature, index) => (
            <div key={index} className="group relative overflow-hidden rounded-3xl bg-white border border-gray-200 hover:shadow-2xl transition-all duration-500">
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={feature.image}
                  alt={feature.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                
                {/* Stats Badge */}
                <div className="absolute top-4 right-4 px-3 py-1 bg-white/90 backdrop-blur-sm text-gray-900 font-semibold text-sm rounded-full">
                  {feature.stats}
                </div>
              </div>

              {/* Content */}
              <div className="p-8">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl flex items-center justify-center">
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">{feature.title}</h3>
                </div>
                <p className="text-gray-600 leading-relaxed mb-6">{feature.description}</p>
                
                <button className="text-orange-600 font-semibold hover:text-orange-700 transition-colors group-hover:translate-x-1 transform duration-300">
                  Explore Now →
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Top Traders & Strategies */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          
          {/* Top Traders */}
          <div>
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-2xl lg:text-3xl font-bold text-gray-900">Top Performers</h3>
              <a href="#" className="text-orange-600 hover:text-orange-700 font-medium">View All →</a>
            </div>
            
            <div className="space-y-4">
              {topTraders.map((trader, index) => (
                <div key={index} className="flex items-center space-x-4 p-6 bg-gradient-to-r from-gray-50 to-white rounded-2xl border border-gray-200 hover:shadow-md transition-all duration-300">
                  <img
                    src={trader.image}
                    alt={trader.name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div className="flex-grow">
                    <div className="flex items-center space-x-2 mb-1">
                      <h4 className="font-semibold text-gray-900">{trader.name}</h4>
                      {trader.verified && (
                        <Award className="w-4 h-4 text-blue-500" />
                      )}
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{trader.title} • {trader.location}</p>
                    <div className="flex items-center space-x-4 text-sm">
                      <span className="text-green-600 font-semibold">{trader.winRate} Win Rate</span>
                      <span className="text-gray-500">{trader.followers} Followers</span>
                      <span className="text-gray-500">{trader.strategies} Strategies</span>
                    </div>
                  </div>
                  <button className="px-4 py-2 bg-orange-600 text-white font-medium rounded-lg hover:bg-orange-700 transition-colors">
                    Follow
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Popular Strategies */}
          <div>
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-2xl lg:text-3xl font-bold text-gray-900">Trending Strategies</h3>
              <a href="#" className="text-orange-600 hover:text-orange-700 font-medium">View All →</a>
            </div>
            
            <div className="space-y-4">
              {recentStrategies.map((strategy, index) => (
                <div key={index} className="p-6 bg-white rounded-2xl border border-gray-200 hover:shadow-lg transition-all duration-300 hover:border-orange-200">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">{strategy.title}</h4>
                      <p className="text-sm text-gray-600">by {strategy.author}</p>
                    </div>
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
                      {strategy.type}
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="text-center">
                        <div className="text-lg font-bold text-green-600">{strategy.performance}</div>
                        <div className="text-xs text-gray-500">{strategy.period}</div>
                      </div>
                      <div className="flex items-center space-x-1 text-gray-500 text-sm">
                        <Eye className="w-4 h-4" />
                        <span>{strategy.followers}</span>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <button className="p-2 text-gray-400 hover:text-red-500 transition-colors">
                        <Heart className="w-5 h-5" />
                      </button>
                      <button className="px-4 py-2 bg-orange-600 text-white font-medium rounded-lg hover:bg-orange-700 transition-colors text-sm">
                        Copy Strategy
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Community CTA */}
        <div className="mt-20 text-center">
          <div className="inline-flex flex-col lg:flex-row items-center gap-8 p-8 bg-gradient-to-r from-orange-600 to-red-600 rounded-3xl text-white max-w-5xl">
            <div className="text-left flex-grow">
              <MessageCircle className="w-12 h-12 mb-4 text-orange-200" />
              <h3 className="text-2xl lg:text-3xl font-bold mb-4">
                Ready to Join the Community?
              </h3>
              <p className="text-orange-100 mb-6 text-lg leading-relaxed">
                Connect with like-minded traders, share strategies, and learn from the best. 
                Your trading community is waiting for you!
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href="https://www.community.marketmaya.com/"
                  className="px-8 py-3 bg-white text-orange-600 font-bold rounded-lg hover:bg-gray-50 transition-colors btn-hover-scale"
                  data-testid="community-cta-button"
                >
                  Join Community
                </a>
                <button className="px-8 py-3 border-2 border-white/30 text-white font-semibold rounded-lg hover:bg-white/10 transition-colors">
                  Browse Strategies
                </button>
              </div>
            </div>
            <div className="flex-shrink-0">
              <img
                src="https://images.unsplash.com/photo-1600880292089-90a7e086ee0c"
                alt="Trading Community"
                className="w-48 h-32 lg:w-64 lg:h-40 object-cover rounded-xl shadow-lg"
              />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Community;