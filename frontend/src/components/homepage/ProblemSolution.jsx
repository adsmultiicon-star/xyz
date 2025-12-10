import React from 'react';
import { AlertTriangle, CheckCircle, Target, TrendingUp, Shield, Clock } from 'lucide-react';

const ProblemSolution = () => {
  const problems = [
    {
      icon: AlertTriangle,
      title: "Emotional Trading Decisions",
      description: "Fear and greed lead to impulsive trades and consistent losses"
    },
    {
      icon: Clock,
      title: "Manual Monitoring 24/7",
      description: "Missing opportunities while sleeping or away from screens"
    },
    {
      icon: TrendingUp,
      title: "Complex Strategy Development",
      description: "Difficult to build and test profitable trading strategies"
    },
    {
      icon: Shield,
      title: "High Platform Costs",
      description: "Expensive licenses and subscriptions before seeing results"
    }
  ];

  const solutions = [
    {
      icon: Target,
      title: "AI-Powered Automation",
      description: "Eliminate emotions with disciplined, rule-based algorithmic trading",
      highlight: true
    },
    {
      icon: Clock,
      title: "24/7 Market Monitoring",
      description: "Never miss an opportunity with round-the-clock automated execution"
    },
    {
      icon: CheckCircle,
      title: "No-Code Strategy Builder",
      description: "Build winning strategies using simple drag-and-drop tools"
    },
    {
      icon: TrendingUp,
      title: "First Trade, Then Pay",
      description: "Zero upfront costs - pay only after profitable trades",
      highlight: true
    }
  ];

  return (
    <section className="py-20 lg:py-32 bg-gradient-to-b from-gray-50 to-white" data-testid="problem-solution-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-20">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Stop Losing Money to
            <span className="block text-red-600">Common Trading Mistakes</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            95% of traders fail due to emotional decisions and lack of proper tools. 
            MarketMaya solves these problems with AI-driven automation.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Problem Side */}
          <div className="space-y-8">
            <div className="text-center lg:text-left mb-10">
              <div className="inline-flex items-center px-4 py-2 bg-red-100 text-red-700 rounded-full text-sm font-medium mb-4">
                <AlertTriangle className="w-4 h-4 mr-2" />
                Traditional Trading Problems
              </div>
              <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
                Why Most Traders Struggle
              </h3>
              <p className="text-gray-600">
                These are the biggest challenges facing individual traders today
              </p>
            </div>

            <div className="space-y-6">
              {problems.map((problem, index) => (
                <div 
                  key={index} 
                  className="flex items-start space-x-4 p-6 bg-white rounded-xl border border-gray-200 hover:border-red-200 hover:shadow-md transition-all duration-300"
                >
                  <div className="flex-shrink-0 w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                    <problem.icon className="w-6 h-6 text-red-600" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">{problem.title}</h4>
                    <p className="text-gray-600">{problem.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Solution Side */}
          <div className="space-y-8">
            <div className="text-center lg:text-left mb-10">
              <div className="inline-flex items-center px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-medium mb-4">
                <CheckCircle className="w-4 h-4 mr-2" />
                MarketMaya Solutions
              </div>
              <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
                How We Solve Every Problem
              </h3>
              <p className="text-gray-600">
                Advanced algorithmic trading made simple and accessible for everyone
              </p>
            </div>

            <div className="space-y-6">
              {solutions.map((solution, index) => (
                <div 
                  key={index} 
                  className={`flex items-start space-x-4 p-6 rounded-xl border transition-all duration-300 hover:shadow-lg ${
                    solution.highlight 
                      ? 'bg-gradient-to-r from-blue-50 to-green-50 border-blue-200 hover:border-blue-300' 
                      : 'bg-white border-gray-200 hover:border-green-200'
                  }`}
                >
                  <div className={`flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center ${
                    solution.highlight 
                      ? 'bg-gradient-to-r from-blue-500 to-green-500' 
                      : 'bg-green-100'
                  }`}>
                    <solution.icon className={`w-6 h-6 ${
                      solution.highlight ? 'text-white' : 'text-green-600'
                    }`} />
                  </div>
                  <div>
                    <h4 className={`text-lg font-semibold mb-2 ${
                      solution.highlight ? 'text-blue-900' : 'text-gray-900'
                    }`}>
                      {solution.title}
                    </h4>
                    <p className="text-gray-600">{solution.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16 lg:mt-20">
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 p-6 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl text-white">
            <div className="text-left">
              <h4 className="text-xl font-bold mb-2">Ready to Trade Like a Pro?</h4>
              <p className="text-blue-100">Join 10,000+ successful algorithmic traders today</p>
            </div>
            <a
              href="https://terminal.marketmaya.com/auth/register"
              className="px-8 py-3 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-50 transition-colors btn-hover-scale whitespace-nowrap"
              data-testid="solution-cta-button"
            >
              Start Free Trial
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};

export default ProblemSolution;