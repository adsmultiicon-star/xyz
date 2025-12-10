import React from 'react';
import Navigation from './Navigation';
import Footer from './Footer';
import { Users, TrendingUp, Share2, MessageCircle, Star, Award, Eye, Heart, ArrowRight } from 'lucide-react';

const Community = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-br from-orange-50 to-red-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            Join India's Largest
            <span className="block text-gradient bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
              Trading Community
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Connect with 10,000+ passionate traders, discover winning strategies, and accelerate 
            your trading journey with collective wisdom from our thriving community.
          </p>
          <a
            href="https://www.community.marketmaya.com/"
            className="inline-flex items-center px-8 py-4 bg-orange-600 text-white font-semibold rounded-xl hover:bg-orange-700 transition-colors btn-hover-scale"
          >
            Join Community Now
            <ArrowRight className="w-5 h-5 ml-2" />
          </a>
        </div>
      </section>

      {/* Community Stats */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div className="p-6">
              <div className="text-4xl font-bold text-orange-600 mb-2">10,000+</div>
              <div className="text-gray-600">Active Members</div>
            </div>
            <div className="p-6">
              <div className="text-4xl font-bold text-green-600 mb-2">2,500+</div>
              <div className="text-gray-600">Shared Strategies</div>
            </div>
            <div className="p-6">
              <div className="text-4xl font-bold text-blue-600 mb-2">500+</div>
              <div className="text-gray-600">Expert Traders</div>
            </div>
            <div className="p-6">
              <div className="text-4xl font-bold text-purple-600 mb-2">1,000+</div>
              <div className="text-gray-600">Daily Discussions</div>
            </div>
          </div>
        </div>
      </section>

      {/* Community Features */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              What Makes Our Community Special
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              More than just a forum - it's your gateway to trading success
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="p-8 bg-white rounded-2xl border border-gray-200 hover:shadow-lg transition-all">
              <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl flex items-center justify-center mb-6">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Expert Network</h3>
              <p className="text-gray-600 mb-6">Connect with professional traders who share proven strategies and insights.</p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Verified expert traders</li>
                <li>• Live trading sessions</li>
                <li>• One-on-one mentorship</li>
                <li>• Market analysis</li>
              </ul>
            </div>

            <div className="p-8 bg-white rounded-2xl border border-gray-200 hover:shadow-lg transition-all">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-blue-500 rounded-2xl flex items-center justify-center mb-6">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Strategy Marketplace</h3>
              <p className="text-gray-600 mb-6">Browse, filter, and follow proven strategies from top performers.</p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Performance-ranked strategies</li>
                <li>• Filter by risk/return</li>
                <li>• Copy successful trades</li>
                <li>• Real-time updates</li>
              </ul>
            </div>

            <div className="p-8 bg-white rounded-2xl border border-gray-200 hover:shadow-lg transition-all">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mb-6">
                <Share2 className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Collaborative Learning</h3>
              <p className="text-gray-600 mb-6">Share your strategies, get feedback, and grow together.</p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Strategy feedback</li>
                <li>• Group discussions</li>
                <li>• Educational content</li>
                <li>• Peer support</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 bg-gradient-to-r from-orange-600 to-red-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Ready to Connect with Fellow Traders?
          </h2>
          <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">
            Join thousands of successful traders sharing strategies and growing together.
          </p>
          <a
            href="https://www.community.marketmaya.com/"
            className="inline-flex items-center px-8 py-4 bg-white text-orange-600 font-bold rounded-xl hover:bg-gray-50 transition-colors btn-hover-scale"
          >
            Join Community Free
            <ArrowRight className="w-5 h-5 ml-2" />
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Community;