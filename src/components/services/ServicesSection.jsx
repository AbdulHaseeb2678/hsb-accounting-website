import React from 'react';
import { BookOpen, BarChart3, Calculator, CheckCircle } from 'lucide-react';

export default function ServicesSection() {
  return (
    <section id="services" className="py-24 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Our Core Services</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Comprehensive financial solutions tailored to your growth stage.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl transition-shadow duration-300 group">
            <div className="w-14 h-14 bg-sky-50 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <BookOpen className="text-sky-600" size={32} />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">Full-Service Bookkeeping</h3>
            <p className="text-slate-600 leading-relaxed mb-6">
              Complete management of your daily financial transactions. We ensure every penny is accounted for and categorized correctly.
            </p>
            <ul className="space-y-2">
              {['Transaction Categorization', 'Bank Reconciliations', 'Monthly Financial Statements'].map(feature => (
                <li key={feature} className="flex items-center gap-2 text-sm text-slate-500">
                  <CheckCircle size={16} className="text-green-500" /> {feature}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl transition-shadow duration-300 group relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-sky-600 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">POPULAR</div>
            <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <BarChart3 className="text-blue-600" size={32} />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">Financial Reporting</h3>
            <p className="text-slate-600 leading-relaxed mb-6">
              Clear, actionable reports delivered on time. Understand your Profit & Loss and Balance Sheet at a glance.
            </p>
            <ul className="space-y-2">
              {['Custom Reporting', 'Cash Flow Analysis', 'Year-End Preparation'].map(feature => (
                <li key={feature} className="flex items-center gap-2 text-sm text-slate-500">
                  <CheckCircle size={16} className="text-green-500" /> {feature}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl transition-shadow duration-300 group">
            <div className="w-14 h-14 bg-indigo-50 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Calculator className="text-indigo-600" size={32} />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">Advisory & Setup</h3>
            <p className="text-slate-600 leading-relaxed mb-6">
              Setting up QuickBooks or Xero? Need advice on streamlining expenses? We help you build a solid foundation.
            </p>
            <ul className="space-y-2">
              {['Software Setup & Training', 'Expense Management', 'Process Optimization'].map(feature => (
                <li key={feature} className="flex items-center gap-2 text-sm text-slate-500">
                  <CheckCircle size={16} className="text-green-500" /> {feature}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}