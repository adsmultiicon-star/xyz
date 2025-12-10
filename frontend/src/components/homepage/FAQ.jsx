import React, { useState } from 'react';
import { Plus, Minus, HelpCircle, Shield, Clock, DollarSign } from 'lucide-react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      category: "Getting Started",
      icon: HelpCircle,
      questions: [
        {
          question: "How does the 'First Trade, Then Pay' model work?",
          answer: "You can use all our features for free, including building strategies and paper trading. You only pay ₹1 per profitable trade when you start live trading. If your trade is not profitable, you pay nothing. This ensures we're aligned with your success."
        },
        {
          question: "Do I need coding knowledge to use MarketMaya?",
          answer: "Not at all! Our drag-and-drop strategy builder is designed for traders without programming knowledge. We provide pre-built templates and an intuitive interface. However, if you're a developer, we also offer advanced customization options and API access."
        },
        {
          question: "Which brokers can I connect with MarketMaya?",
          answer: "We support 20+ major Indian brokers including Zerodha, Angel One, Upstox, 5paisa, ICICI Direct, HDFC Securities, and more. Integration is done through secure API connections that you can set up in minutes."
        },
        {
          question: "How accurate is the backtesting data?",
          answer: "Our backtesting uses tick-by-tick historical data from NSE, BSE, MCX, and other exchanges spanning 3+ years. The data is cleaned and adjusted for corporate actions, ensuring 99.9% accuracy for reliable strategy validation."
        }
      ]
    },
    {
      category: "Pricing & Payments", 
      icon: DollarSign,
      questions: [
        {
          question: "Are there any hidden fees or charges?",
          answer: "Absolutely no hidden fees! Our pricing is completely transparent. Free plan is forever free. Pay Per Success plan charges only ₹1 per profitable trade. Professional plan is ₹9,999/month with everything included. No setup fees, no data fees, no license costs."
        },
        {
          question: "What happens if my strategy loses money?",
          answer: "You pay nothing for losing trades in our Pay Per Success model. We believe in sharing both risks and rewards with our users. This incentivizes us to provide the best possible platform and tools for your success."
        },
        {
          question: "Can I cancel or downgrade my plan anytime?",
          answer: "Yes, you have complete flexibility. You can cancel, upgrade, or downgrade your plan at any time without any cancellation fees. Your data and strategies remain safe, and you can always restart when needed."
        },
        {
          question: "How is 'profitable trade' calculated?",
          answer: "A profitable trade is when your net P&L (after brokerage and taxes) is positive. We calculate this at the trade close and charge ₹1 only for net positive trades. The calculation is transparent and can be viewed in your dashboard."
        }
      ]
    },
    {
      category: "Security & Support",
      icon: Shield, 
      questions: [
        {
          question: "How secure is my trading data and strategies?",
          answer: "We use bank-grade encryption (SSL 256-bit) and are ISO 27001 certified. Your data is stored in secure Indian servers with regular backups. We never share your strategies or personal information with third parties."
        },
        {
          question: "What kind of support do you provide?",
          answer: "Free users get email support within 24 hours. Pay Per Success users get priority email and chat support within 4 hours. Professional users get dedicated account managers and 24/7 phone support."
        },
        {
          question: "Can I paper trade before going live?",
          answer: "Yes! Paper trading with virtual money is available for free forever. You can test your strategies in real market conditions without risking actual capital. This helps build confidence before live trading."
        },
        {
          question: "What if the platform goes down during market hours?",
          answer: "We maintain 99.9% uptime with redundant servers and automatic failovers. In rare cases of downtime, you can always trade through your broker's platform directly. We also provide SMS/email alerts for critical situations."
        }
      ]
    }
  ];

  const toggleFAQ = (categoryIndex, questionIndex) => {
    const index = categoryIndex * 100 + questionIndex;
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section className="py-20 lg:py-32 bg-gray-50" data-testid="faq-section">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-20">
          <div className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-6">
            <HelpCircle className="w-4 h-4 mr-2" />
            Frequently Asked Questions
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Got Questions?
            <span className="block text-gradient bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              We've Got Answers
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Everything you need to know about MarketMaya's algorithmic trading platform. 
            Can't find what you're looking for? Contact our support team.
          </p>
        </div>

        {/* FAQ Categories */}
        <div className="space-y-8">
          {faqs.map((category, categoryIndex) => (
            <div key={categoryIndex} className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
              {/* Category Header */}
              <div className="px-8 py-6 bg-gradient-to-r from-gray-50 to-white border-b border-gray-200">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                    <category.icon className="w-5 h-5 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">{category.category}</h3>
                </div>
              </div>

              {/* Questions */}
              <div className="divide-y divide-gray-200">
                {category.questions.map((faq, questionIndex) => {
                  const index = categoryIndex * 100 + questionIndex;
                  const isOpen = openIndex === index;
                  
                  return (
                    <div key={questionIndex} className="px-8 py-6">
                      <button
                        onClick={() => toggleFAQ(categoryIndex, questionIndex)}
                        className="flex items-start justify-between w-full text-left focus:outline-none group"
                        data-testid={`faq-question-${categoryIndex}-${questionIndex}`}
                      >
                        <h4 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors pr-8 leading-relaxed">
                          {faq.question}
                        </h4>
                        <div className={`flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center transition-all duration-300 ${
                          isOpen ? 'bg-blue-600' : 'group-hover:bg-blue-200'
                        }`}>
                          {isOpen ? (
                            <Minus className="w-5 h-5 text-white" />
                          ) : (
                            <Plus className={`w-5 h-5 transition-colors ${isOpen ? 'text-white' : 'text-blue-600 group-hover:text-blue-700'}`} />
                          )}
                        </div>
                      </button>
                      
                      <div className={`transition-all duration-500 ease-in-out overflow-hidden ${
                        isOpen ? 'max-h-96 mt-4' : 'max-h-0'
                      }`}>
                        <p className="text-gray-600 leading-relaxed pr-12">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Contact Support CTA */}
        <div className="mt-16 text-center">
          <div className="inline-flex flex-col lg:flex-row items-center gap-6 p-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl text-white max-w-4xl">
            <div className="text-left">
              <h3 className="text-2xl font-bold mb-3">Still Have Questions?</h3>
              <p className="text-blue-100 mb-4">
                Our support team is here to help you succeed. Get personalized answers 
                and guidance from our trading experts.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href="/contact"
                  className="px-8 py-3 bg-white text-blue-600 font-bold rounded-lg hover:bg-gray-50 transition-colors btn-hover-scale"
                  data-testid="faq-contact-button"
                >
                  Contact Support
                </a>
                <button className="px-8 py-3 border-2 border-white/30 text-white font-semibold rounded-lg hover:bg-white/10 transition-colors">
                  Schedule Call
                </button>
              </div>
            </div>
            <div className="flex-shrink-0">
              <div className="w-48 h-32 lg:w-56 lg:h-36 bg-white/10 rounded-xl flex items-center justify-center">
                <div className="text-center">
                  <Clock className="w-12 h-12 text-white/80 mx-auto mb-2" />
                  <p className="text-white/80 font-medium">24/7 Support</p>
                  <p className="text-white/60 text-sm">For Pro Users</p>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default FAQ;