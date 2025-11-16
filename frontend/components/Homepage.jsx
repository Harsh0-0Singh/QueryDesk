import React from 'react';
import { Mail, MessageCircle, Globe } from 'lucide-react'; // Icons for features

const Homepage = () => {
  return (
    <div className="bg-white min-h-screen">
      <main>
        {/* === 1. Hero Section === */}
        <section className="max-w-7xl mx-auto pt-20 pb-16 px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 tracking-tight">
              Effortless Complaint Management.
            </h1>
            <p className="mt-4 text-xl text-gray-500 max-w-2xl mx-auto">
              Streamline user feedback from **WhatsApp**, **Email**, and your **Website Form**. Categorize, prioritize, and resolve with ease.
            </p>
            <div className="mt-8">
              <button className="px-8 py-3 text-lg font-medium text-white bg-indigo-600 border border-transparent rounded-lg shadow-lg hover:bg-indigo-700 transition duration-300 transform hover:scale-[1.02]">
                Get Started Free
              </button>
            </div>
          </div>
        </section>

        {/* === 2. Multi-Channel Visual/Features Section === */}
        <section id="channels" className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            One Desk. All Channels.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            
            {/* WhatsApp Card */}
            <div className="p-8 bg-white border border-gray-100 rounded-xl shadow-lg hover:shadow-xl transition duration-300 text-center">
              <MessageCircle className="h-10 w-10 text-green-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">WhatsApp Integration</h3>
              <p className="text-gray-500">
                Instantly capture support messages directly from your business WhatsApp account.
              </p>
            </div>
            
            {/* Email Card */}
            <div className="p-8 bg-white border border-gray-100 rounded-xl shadow-lg hover:shadow-xl transition duration-300 text-center">
              <Mail className="h-10 w-10 text-red-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Dedicated Email Inboxes</h3>
              <p className="text-gray-500">
                Forward complaints to a dedicated inbox, automatically turning them into tickets.
              </p>
            </div>
            
            {/* Website Form Card */}
            <div className="p-8 bg-white border border-gray-100 rounded-xl shadow-lg hover:shadow-xl transition duration-300 text-center">
              <Globe className="h-10 w-10 text-blue-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Custom Web Forms</h3>
              <p className="text-gray-500">
                Integrate our customizable forms directly into your existing website.
              </p>
            </div>

          </div>
        </section>

        {/* === 3. Core Features Section (Categorization & Ticketing) === */}
        <section id="features" className="bg-gray-50 py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
              Automated Intelligence
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
              
              {/* Feature 1: Categorization */}
              <div className="p-6">
                <span className="inline-block text-indigo-600 bg-indigo-100 rounded-full px-3 py-1 text-sm font-semibold mb-4">
                  AI-Powered
                </span>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  Smart Categorization & Tagging
                </h3>
                <p className="text-gray-600">
                  Stop manually reading and sorting complaints. QueryDesk uses machine learning to automatically assign categories (e.g., 'Billing Issue', 'Bug Report', 'Feature Request') and tags, ensuring issues reach the right team immediately.
                </p>
              </div>
              
              {/* Feature 2: Ticketing */}
              <div className="p-6">
                <span className="inline-block text-green-600 bg-green-100 rounded-full px-3 py-1 text-sm font-semibold mb-4">
                  Efficiency
                </span>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  Instant Ticket Generation
                </h3>
                <p className="text-gray-600">
                  Every incoming complaint is automatically converted into a traceable ticket. Set up priority levels based on keywords or user history to keep critical issues at the top of the queue.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* === 4. Final CTA Section === */}
        <section className="text-center py-20 bg-white">
          <h2 className="text-3xl font-bold text-gray-900">
            Ready to resolve issues faster?
          </h2>
          <p className="mt-3 text-xl text-gray-500">
            Start your free 14-day trial today—no credit card required.
          </p>
          <div className="mt-8">
            <button className="px-8 py-3 text-lg font-medium text-indigo-600 border-2 border-indigo-600 rounded-lg hover:bg-indigo-600 hover:text-white transition duration-300">
              Request a Demo
            </button>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Homepage;