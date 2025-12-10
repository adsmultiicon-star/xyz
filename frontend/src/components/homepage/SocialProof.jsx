import React from 'react';
import { Star, TrendingUp, Users, Award, Quote, CheckCircle } from 'lucide-react';

const SocialProof = () => {
  const testimonials = [
    {
      name: "Rajesh Kumar",
      title: "Day Trader",
      location: "Mumbai",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      rating: 5,
      text: "MarketMaya transformed my trading completely. The AI strategies helped me achieve 78% win rate in just 3 months. The 'First Trade Then Pay' model was perfect for me as a beginner.",
      result: "₹2.5L profit in 3 months",
      verified: true
    },
    {
      name: "Priya Sharma",
      title: "Investment Advisor",
      location: "Delhi",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
      rating: 5,
      text: "The backtesting feature is incredibly powerful. I can validate strategies with 3 years of data before risking real money. My clients love the consistent returns we're achieving.",
      result: "85% client retention",
      verified: true
    },
    {
      name: "Amit Patel",
      title: "Swing Trader",
      location: "Ahmedabad",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      rating: 5,
      text: "Been trading for 8 years manually. MarketMaya's automation saved me 6 hours daily while increasing my profits by 40%. The community insights are invaluable.",
      result: "40% profit increase",
      verified: true
    },
    {
      name: "Sneha Reddy",
      title: "Algo Trader",
      location: "Bangalore",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      rating: 5,
      text: "As a tech professional, I needed sophisticated tools. MarketMaya's advanced plugins and low-latency execution give me the edge I need in competitive markets.",
      result: "Sub-ms execution speed",
      verified: true
    }
  ];

  const stats = [
    {
      icon: Users,
      value: "10,000+",
      label: "Active Traders",
      color: "blue"
    },
    {
      icon: TrendingUp,
      value: "₹50Cr+",
      label: "Daily Trading Volume",
      color: "green"
    },
    {
      icon: Award,
      value: "99.9%",
      label: "Platform Uptime",
      color: "purple"
    },
    {
      icon: Star,
      value: "4.9/5",
      label: "User Rating",
      color: "yellow"
    }
  ];

  const achievements = [
    "Featured in Economic Times as 'Best Algo Platform 2024'",
    "Winner of FinTech Innovation Award 2024",
    "Trusted by 50+ institutional traders",
    "ISO 27001 certified for data security"
  ];

  return (
    <section className="py-20 lg:py-32 bg-white" data-testid="social-proof-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-20">
          <div className="inline-flex items-center px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-medium mb-6">
            <Award className="w-4 h-4 mr-2" />
            Trusted by Thousands of Successful Traders
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Real Results from
            <span className="block text-gradient bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
              Real Traders
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Don't just take our word for it. See what our community of successful traders 
            has achieved with MarketMaya's algorithmic trading platform.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => (
            <div key={index} className="text-center p-6 bg-gradient-to-br from-gray-50 to-white rounded-2xl border border-gray-200 hover:shadow-lg transition-all duration-300">
              <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4 ${
                stat.color === 'blue' ? 'bg-blue-100 text-blue-600' :
                stat.color === 'green' ? 'bg-green-100 text-green-600' :
                stat.color === 'purple' ? 'bg-purple-100 text-purple-600' :
                'bg-yellow-100 text-yellow-600'
              }`}>
                <stat.icon className="w-8 h-8" />
              </div>
              <div className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2">{stat.value}</div>
              <div className="text-gray-600 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Testimonials Grid */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 mb-16">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index} 
              className="relative p-8 bg-gradient-to-br from-white to-gray-50 rounded-2xl border border-gray-200 hover:shadow-xl transition-all duration-500 card-hover"
              data-testid={`testimonial-card-${index}`}
            >
              {/* Quote Icon */}
              <Quote className="w-8 h-8 text-blue-300 mb-4" />

              {/* Testimonial Text */}
              <p className="text-gray-700 leading-relaxed mb-6 text-lg">
                "{testimonial.text}"
              </p>

              {/* Result Badge */}
              <div className="inline-flex items-center px-4 py-2 bg-green-50 text-green-700 rounded-full text-sm font-semibold mb-6">
                <TrendingUp className="w-4 h-4 mr-2" />
                {testimonial.result}
              </div>

              {/* Author Info */}
              <div className="flex items-center space-x-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <div className="flex items-center space-x-2">
                    <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                    {testimonial.verified && (
                      <CheckCircle className="w-4 h-4 text-green-500" />
                    )}
                  </div>
                  <p className="text-sm text-gray-600">{testimonial.title} • {testimonial.location}</p>
                  
                  {/* Star Rating */}
                  <div className="flex items-center mt-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Achievements */}
        <div className="text-center mb-16">
          <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-8">
            Industry Recognition & Trust
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {achievements.map((achievement, index) => (
              <div key={index} className="flex items-center space-x-3 p-4 bg-blue-50 rounded-xl border border-blue-100">
                <Award className="w-5 h-5 text-blue-600 flex-shrink-0" />
                <span className="text-sm font-medium text-blue-800">{achievement}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="text-center">
          <div className="inline-flex flex-col lg:flex-row items-center gap-8 p-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl text-white">
            <div className="text-left">
              <h3 className="text-2xl font-bold mb-3">
                Join 10,000+ Successful Traders
              </h3>
              <p className="text-blue-100 mb-4">
                Start your algorithmic trading journey with India's most trusted platform
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href="https://terminal.marketmaya.com/auth/register"
                  className="px-8 py-3 bg-white text-blue-600 font-bold rounded-lg hover:bg-gray-50 transition-colors btn-hover-scale"
                  data-testid="social-proof-cta-button"
                >
                  Start Free Trial
                </a>
                <button className="px-8 py-3 border-2 border-white/30 text-white font-semibold rounded-lg hover:bg-white/10 transition-colors">
                  View Success Stories
                </button>
              </div>
            </div>
            <div className="flex-shrink-0">
              <div className="w-48 h-32 lg:w-64 lg:h-40 bg-white/10 rounded-xl flex items-center justify-center">
                <div className="text-center">
                  <Users className="w-16 h-16 text-white/80 mx-auto mb-2" />
                  <p className="text-white/80 font-medium">Trusted Community</p>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default SocialProof;