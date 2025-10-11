import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Users, TrendingUp, Shield, Truck, CheckCircle, BarChart3, MapPin, Clock } from 'lucide-react';
import { mockStats } from './Mock';

export const HomePage = () => {
  const howItWorksSteps = [
    {
      step: 1,
      title: "Farmer Upload",
      description: "Farmers upload crop details, quantity, location, and real-time photos of their produce",
      icon: <Users className="w-8 h-8 text-green-600" />
    },
    {
      step: 2,
      title: "Wholesaler Demand",
      description: "Wholesalers browse available crops, check quality, and place minimum 1-ton orders",
      icon: <TrendingUp className="w-8 h-8 text-orange-500" />
    },
    {
      step: 3,
      title: "Delivery & Payment",
      description: "Verified logistics partners deliver crops with secure escrow payment system",
      icon: <CheckCircle className="w-8 h-8 text-green-600" />
    }
  ];

  const verificationSteps = [
    {
      title: "Quality Verification",
      description: "Our field agents verify crop quality and authenticity at farm locations",
      icon: <Shield className="w-6 h-6 text-green-600" />
    },
    {
      title: "Logistics Partnership",
      description: "Tie-ups with trusted logistics companies like Rivigo for reliable delivery",
      icon: <Truck className="w-6 h-6 text-orange-500" />
    },
    {
      title: "Secure Delivery",
      description: "Real-time tracking and quality assurance until delivery completion",
      icon: <MapPin className="w-6 h-6 text-green-600" />
    }
  ];

  return (
    <div className="font-sans">
      {/* Hero Section */}
      <section className="hero-section bg-gradient-to-r from-green-600 via-green-500 to-green-600 text-white relative overflow-hidden">
        <div className="hero-content container mx-auto text-center py-28 px-4 md:px-0">
          <h1 className="hero-title text-5xl md:text-6xl font-extrabold mb-6 leading-tight drop-shadow-lg">
            Connecting Farmers To <br/> Markets Nationwide
          </h1>
          <p className="hero-subtitle text-xl md:text-2xl mb-4 drop-shadow">
            Fair Prices. Trusted Delivery. Direct Trade.
          </p>
          <p className="body-large text-lg md:text-xl mb-8 text-white/80 drop-shadow">
            Eliminate middlemen and get the best prices for your crops. 
            Join thousands of farmers and wholesalers trading directly across India.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/farmer/login"
              className="px-6 py-3 rounded-full bg-yellow-400 text-green-900 font-bold shadow-lg hover:bg-yellow-300 transition-all flex items-center justify-center text-lg"
            >
              Start as Farmer
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
            <Link
              to="/wholesaler/login"
              className="px-6 py-3 rounded-full bg-white text-green-700 font-bold shadow-lg hover:bg-green-50 transition-all flex items-center justify-center text-lg"
            >
              Join as Wholesaler
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white shadow-inner">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="p-4 rounded-lg shadow hover:shadow-lg transition-shadow">
              <h3 className="heading-2 text-green-600 mb-2">{mockStats.totalFarmers.toLocaleString()}</h3>
              <p className="body-medium text-gray-700">Active Farmers</p>
            </div>
            <div className="p-4 rounded-lg shadow hover:shadow-lg transition-shadow">
              <h3 className="heading-2 text-orange-500 mb-2">{mockStats.totalWholesalers.toLocaleString()}</h3>
              <p className="body-medium text-gray-700">Trusted Wholesalers</p>
            </div>
            <div className="p-4 rounded-lg shadow hover:shadow-lg transition-shadow">
              <h3 className="heading-2 text-green-600 mb-2">{mockStats.transactionsCompleted.toLocaleString()}</h3>
              <p className="body-medium text-gray-700">Successful Trades</p>
            </div>
            <div className="p-4 rounded-lg shadow hover:shadow-lg transition-shadow">
              <h3 className="heading-2 text-orange-500 mb-2">₹{(mockStats.totalValueTraded / 10000000).toFixed(1)}Cr</h3>
              <p className="body-medium text-gray-700">Total Value Traded</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="heading-2 text-3xl font-bold mb-4">How AgriSetu Works</h2>
            <p className="body-large text-gray-700 max-w-2xl mx-auto">
              Simple, transparent, and efficient - connecting farmers directly with wholesalers
            </p>
          </div>
          <div className="ai-grid max-w-4xl mx-auto gap-6 md:gap-8">
            {howItWorksSteps.map((step) => (
              <div key={step.step} className="product-card bg-white rounded-xl shadow hover:shadow-lg transition-shadow p-6 text-center">
                <div className="flex justify-center mb-4">
                  <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-4">
                    {step.icon}
                  </div>
                </div>
                <div className="w-8 h-8 rounded-full bg-green-600 text-white flex items-center justify-center mx-auto mb-4 text-sm font-bold">
                  {step.step}
                </div>
                <h3 className="heading-3 mb-3 font-semibold">{step.title}</h3>
                <p className="body-medium text-gray-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Verification & Logistics Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="heading-2 text-3xl font-bold mb-4">Verification & Logistics</h2>
            <p className="body-large text-gray-700 max-w-2xl mx-auto">
              Quality assurance and reliable delivery across India
            </p>
          </div>
          <div className="ai-grid max-w-4xl mx-auto gap-6 md:gap-8">
            {verificationSteps.map((step, index) => (
              <div key={index} className="product-card bg-white rounded-xl shadow hover:shadow-lg transition-shadow p-4">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center flex-shrink-0">
                    {step.icon}
                  </div>
                  <div>
                    <h3 className="heading-3 mb-2 font-semibold">{step.title}</h3>
                    <p className="body-medium text-gray-600">{step.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Revenue Model Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto text-center">
          <h2 className="heading-2 text-3xl font-bold mb-4">Win-Win Revenue Model</h2>
          <p className="body-large text-gray-700 max-w-2xl mx-auto mb-12">
            Everyone benefits: farmers get better prices, wholesalers save costs
          </p>
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div className="bg-white rounded-xl p-6 shadow hover:shadow-lg transition-shadow">
                <TrendingUp className="w-12 h-12 text-green-600 mx-auto mb-4" />
                <h3 className="heading-3 mb-2 text-green-600 font-semibold">Farmer Price ↑</h3>
                <p className="body-medium text-gray-600">{mockStats.averagePriceBenefit}% higher prices by eliminating middlemen</p>
              </div>
              <div className="bg-white rounded-xl p-6 shadow hover:shadow-lg transition-shadow">
                <BarChart3 className="w-12 h-12 text-orange-500 mx-auto mb-4" />
                <h3 className="heading-3 mb-2 text-orange-500 font-semibold">Wholesaler Cost ↓</h3>
                <p className="body-medium text-gray-600">Lower procurement costs with direct sourcing</p>
              </div>
              <div className="bg-white rounded-xl p-6 shadow hover:shadow-lg transition-shadow">
                <Clock className="w-12 h-12 text-green-600 mx-auto mb-4" />
                <h3 className="heading-3 mb-2 text-green-600 font-semibold">AgriSetu Margin</h3>
                <p className="body-medium text-gray-600">We earn from price gap optimization + small commission</p>
              </div>
            </div>

            <div className="mt-8 p-6 rounded-lg bg-green-50 border border-green-200 shadow-inner">
              <p className="body-medium text-center text-green-900 font-semibold">
                <strong>Logistics Cost:</strong> Borne by AgriSetu through partnerships with logistics companies.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto text-center">
          <h2 className="heading-2 text-3xl font-bold mb-4">Ready to Transform Agricultural Trade?</h2>
          <p className="body-large text-gray-700 mb-8 max-w-2xl mx-auto">
            Join thousands of farmers and wholesalers already benefiting from direct trade
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/farmer/signup"
              className="px-6 py-3 rounded-full bg-yellow-400 text-green-900 font-bold shadow-lg hover:bg-yellow-300 transition-all flex items-center justify-center text-lg"
            >
              Register as Farmer
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
            <Link
              to="/wholesaler/signup"
              className="px-6 py-3 rounded-full bg-white text-green-700 font-bold shadow-lg hover:bg-green-50 transition-all flex items-center justify-center text-lg"
            >
              Register as Wholesaler
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
