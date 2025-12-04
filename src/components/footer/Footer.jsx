import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-slate-50 border-t border-slate-200 py-12">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
               <span className="text-2xl font-bold text-slate-800">HSB</span>
               <span className="text-xs font-medium text-slate-500 uppercase tracking-widest border-l border-slate-300 pl-2">Accounting & Advisory</span>
            </div>
            <p className="text-slate-500 text-sm max-w-xs">
              Empowering businesses with financial clarity and strategic insights.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-slate-900 mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>Bookkeeping</li>
              <li>Financial Reporting</li>
              <li>Advisory</li>
              <li>Software Setup</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-slate-900 mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-slate-600">
              <li className="hover:text-sky-600 cursor-pointer">Privacy Policy</li>
              <li className="hover:text-sky-600 cursor-pointer">Terms of Service</li>
              <li className="hover:text-sky-600 cursor-pointer">Cookie Policy</li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-slate-500 text-sm">
            &copy; {new Date().getFullYear()} HSB Accounting & Advisory. All rights reserved.
          </div>
          <div className="flex gap-4">
             {/* Social placeholders could go here */}
          </div>
        </div>
      </div>
    </footer>
  );
}