import { Mail, ShieldCheck, Check } from 'lucide-react';

export default function ContactForm() {
  return (
    <section className="py-24 bg-white">
        <div className="container mx-auto px-3 sm:px-6">
          <div id="contact" className="scroll-mt-5 md:scroll-mt-[clamp(16px,calc(50svh-398px),96px)] max-w-6xl mx-auto bg-slate-900 rounded-3xl shadow-xl overflow-hidden border border-slate-800">
            <div className="grid md:grid-cols-2">
              <div className="p-8 lg:p-10 xl:p-14 flex flex-col justify-center relative overflow-hidden bg-gradient-to-br from-slate-900 to-slate-800">
                <div className="absolute top-0 right-0 w-64 h-64 bg-sky-600 rounded-full blur-3xl opacity-10 -mr-32 -mt-32"></div>
                
                <div className="relative z-10">
                  <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">Book Your Free Strategy Session</h3>
                  <p className="text-slate-300 text-lg mb-8 leading-relaxed">
                    Find out how much time and money you can save. We'll discuss your unique situation and provide an immediate roadmap.
                  </p>
                  
                  <div className="space-y-6 mb-10">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-sky-900/50 flex items-center justify-center flex-shrink-0 border border-sky-800">
                        <Check size={20} className="text-sky-400" />
                      </div>
                      <div>
                        <h4 className="text-white font-semibold">30-Min Expert Consultation</h4>
                        <p className="text-slate-400 text-sm">No sales pressure, just actionable advice.</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-sky-900/50 flex items-center justify-center flex-shrink-0 border border-sky-800">
                        <Check size={20} className="text-sky-400" />
                      </div>
                      <div>
                        <h4 className="text-white font-semibold">Software Setup & Cleanup Review</h4>
                        <p className="text-slate-400 text-sm">We'll assess your current Xero/QuickBooks health.</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-sky-900/50 flex items-center justify-center flex-shrink-0 border border-sky-800">
                        <Check size={20} className="text-sky-400" />
                      </div>
                      <div>
                        <h4 className="text-white font-semibold">Tax Efficiency Check</h4>
                        <p className="text-slate-400 text-sm">Identify immediate deduction opportunities.</p>
                      </div>
                    </div>
                  </div>

                  <div className="pt-8 border-t border-slate-800">
                    <div className="flex flex-col sm:flex-row gap-6 mb-6">
                      <a href="mailto:abdulhbwork@gmail.com" className="flex items-center gap-3 text-white hover:text-sky-400 transition-colors group">
                        <Mail size={20} className="text-sky-500 group-hover:animate-bounce" />
                        <span>abdulhbwork@gmail.com</span>
                      </a>
                    </div>
                    
                    <div className="flex items-center gap-3 bg-slate-800/50 px-4 py-2 rounded-lg w-fit border border-slate-700">
                      <ShieldCheck size={18} className="text-green-400" />
                      <span className="text-slate-300 text-xs font-medium uppercase tracking-wider">Certified Partner: QuickBooks & Xero</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="order-first md:order-last bg-white flex items-center justify-center min-w-0 py-6 min-[380px]:px-3 sm:px-6 md:px-3 lg:px-8">
                <iframe
                  title="Choose a consultation date and time with Abdul Haseeb"
                  src="https://calendly.com/abdulhbwork/30min?embed_domain=hsb-accounting-website.vercel.app&embed_type=Inline&hide_landing_page_details=1&hide_gdpr_banner=1&primary_color=0865cd"
                  className="w-full max-w-lg border-0 h-[664px]"
                  loading="eager"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
  );
}
