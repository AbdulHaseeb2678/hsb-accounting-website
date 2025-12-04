import React from 'react';
import { Quote } from 'lucide-react';

export default function Testimonials() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">What Our Clients Say</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-2xl relative shadow-sm border border-slate-100">
            <Quote className="text-sky-200 absolute top-4 right-4" size={40} />
            <p className="text-slate-600 mb-6 italic">"HSB transformed our chaotic books into a streamlined system. For the first time, I actually understand my profit margins."</p>
            <div>
              <p className="font-bold text-slate-900">Sarah J.</p>
              <p className="text-sm text-slate-500">E-commerce Founder</p>
            </div>
          </div>
          <div className="bg-white p-8 rounded-2xl relative shadow-sm border border-slate-100">
            <Quote className="text-sky-200 absolute top-4 right-4" size={40} />
            <p className="text-slate-600 mb-6 italic">"Incredible attention to detail. Abdul spotted deductions I didn't even know existed. Highly recommended."</p>
            <div>
              <p className="font-bold text-slate-900">Michael R.</p>
              <p className="text-sm text-slate-500">Marketing Agency Owner</p>
            </div>
          </div>
          <div className="bg-white p-8 rounded-2xl relative shadow-sm border border-slate-100 md:col-span-2 lg:col-span-1">
            <Quote className="text-sky-200 absolute top-4 right-4" size={40} />
            <p className="text-slate-600 mb-6 italic">"Professional, responsive, and easy to work with. Moving our accounting to HSB was the best decision we made this year."</p>
            <div>
              <p className="font-bold text-slate-900">David K.</p>
              <p className="text-sm text-slate-500">Real Estate Investor</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}