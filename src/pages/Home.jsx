import React, { useState } from 'react';
import { 
  ShoppingBag, Building2, Laptop, Stethoscope, 
  Phone, UserCheck, Clock, ShieldCheck, ChevronRight, 
  ChevronUp, ChevronDown 
} from 'lucide-react';

// Import the components we moved
import HeroSection from '../components/hero/HeroSection';
import ServicesSection from '../components/services/ServicesSection';
import Testimonials from '../components/testimonials/Testimonials';
import ContactForm from '../components/contact/ContactForm';

// --- Small Helper Components (Local to this page) ---

const FAQItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-slate-100 last:border-0">
      <button 
        aria-expanded={isOpen} onClick={() => setIsOpen(!isOpen)}
        className="w-full py-4 flex justify-between items-center text-left focus:outline-none group"
      >
        <span className={`font-semibold ${isOpen ? 'text-sky-600' : 'text-slate-800'} group-hover:text-sky-600 transition-colors`}>
          {question}
        </span>
        {isOpen ? <ChevronUp size={20} className="text-sky-600" /> : <ChevronDown size={20} className="text-slate-400" />}
      </button>
      <div className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-48 opacity-100 pb-4' : 'max-h-0 opacity-0'}`}>
        <p className="text-slate-600 text-sm leading-relaxed">{answer}</p>
      </div>
    </div>
  );
};

const IndustryCard = ({ icon, title, description }) => (
  <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-all group hover:-translate-y-1">
    <div className="w-12 h-12 bg-sky-50 rounded-lg flex items-center justify-center mb-4 group-hover:bg-sky-600 transition-colors">
      {React.createElement(icon, {className:"text-sky-600 group-hover:text-white transition-colors", size:24})}
    </div>
    <h3 className="font-bold text-slate-900 mb-2">{title}</h3>
    <p className="text-slate-500 text-sm leading-relaxed">{description}</p>
  </div>
);

const ProfileImage = ({ src }) => {
  const [imgError, setImgError] = useState(false);
  return (
    <div className="w-64 h-64 bg-slate-100 rounded-full flex items-center justify-center border-8 border-slate-50 shadow-xl relative overflow-hidden">
      {!imgError ? (
        <img loading="lazy" width="256" height="256" src={src} alt="Abdul Haseeb" className="w-full h-full object-cover" onError={() => setImgError(true)} />
      ) : (
        <UserCheck size={80} className="text-slate-300" />
      )}
    </div>
  );
};

// --- Main Home Component ---

export default function Home({ scrollToSection, profilePhotoPath }) {
  return (
    <>
      <HeroSection scrollToSection={scrollToSection} />

      {/* Tech Stack Section */}
      <div className="bg-white border-y border-slate-100 py-8">
        <div className="container mx-auto px-6">
          <p className="text-center text-sm font-semibold text-slate-400 uppercase tracking-widest mb-6">Trusted Expertise In</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
            <span className="text-xl font-bold text-slate-600 flex items-center gap-2"><div className="w-2 h-2 bg-green-500 rounded-full"></div>QuickBooks</span>
            <span className="text-xl font-bold text-slate-600 flex items-center gap-2"><div className="w-2 h-2 bg-blue-500 rounded-full"></div>Xero</span>
            <span className="text-xl font-bold text-slate-600 flex items-center gap-2"><div className="w-2 h-2 bg-indigo-500 rounded-full"></div>Wave</span>
            <span className="text-xl font-bold text-slate-600 flex items-center gap-2"><div className="w-2 h-2 bg-green-700 rounded-full"></div>Excel</span>
            <span className="text-xl font-bold text-slate-600 flex items-center gap-2"><div className="w-2 h-2 bg-sky-500 rounded-full"></div>FreshBooks</span>
          </div>
        </div>
      </div>

      {/* Industries Section */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Industries We Serve</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Accounting isn't one-size-fits-all. We understand the specific financial challenges of your industry.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <IndustryCard 
              icon={ShoppingBag} 
              title="E-Commerce" 
              description="Inventory tracking, COGS analysis, and multi-channel reconciliation for Shopify/Amazon sellers." 
            />
            <IndustryCard 
              icon={Building2} 
              title="Real Estate" 
              description="Property management accounting, rental income tracking, and expense categorization for investors." 
            />
            <IndustryCard 
              icon={Laptop} 
              title="Tech & Startups" 
              description="Burn rate monitoring, SaaS metrics, and investor-ready financial reporting." 
            />
            <IndustryCard 
              icon={Stethoscope} 
              title="Healthcare" 
              description="Private practice bookkeeping, insurance payment reconciliation, and specialized tax compliance." 
            />
          </div>
        </div>
      </section>

      {/* Founder Section */}
      <section id="about" className="py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center gap-12 max-w-5xl mx-auto">
            <div className="w-full md:w-1/3 flex justify-center">
               <ProfileImage src={profilePhotoPath} />
            </div>
            <div className="w-full md:w-2/3">
              <div className="inline-block bg-sky-50 text-sky-700 px-4 py-1 rounded-full text-sm font-bold mb-4">
                Meet Your Lead Accountant
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Abdul Haseeb</h2>
              <p className="text-lg text-slate-600 leading-relaxed mb-6">
                "I started HSB Accounting & Advisory because I saw too many small business owners flying blind. You didn't start your business to stress over spreadsheets. My goal is to give you the clarity and confidence to make big decisions, knowing your numbers are 100% accurate."
              </p>
              <div className="flex gap-6">
                <div>
                   <p className="text-3xl font-bold text-slate-900">5+</p>
                   <p className="text-sm text-slate-500 uppercase tracking-wide">Years Exp.</p>
                </div>
                <div>
                   <p className="text-3xl font-bold text-slate-900">50+</p>
                   <p className="text-sm text-slate-500 uppercase tracking-wide">Clients Helped</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ServicesSection />

      {/* Process Section */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">How It Works</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">Getting started with a new accountant shouldn't be a headache.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 relative">
            <div className="hidden md:block absolute top-12 left-[20%] right-[20%] h-0.5 bg-gradient-to-r from-sky-200 via-blue-200 to-indigo-200 -z-10"></div>

            <div className="relative text-center group">
              <div className="w-24 h-24 mx-auto bg-sky-50 rounded-full flex items-center justify-center mb-6 border-4 border-white shadow-lg group-hover:scale-110 transition-transform duration-300">
                <Phone className="text-sky-600" size={32} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">1. Discovery Call</h3>
              <p className="text-slate-600 text-sm px-6">We chat for 15-30 minutes to understand your business needs and ensure we're a perfect fit.</p>
            </div>

            <div className="relative text-center group">
              <div className="w-24 h-24 mx-auto bg-blue-50 rounded-full flex items-center justify-center mb-6 border-4 border-white shadow-lg group-hover:scale-110 transition-transform duration-300">
                <UserCheck className="text-blue-600" size={32} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">2. Onboarding</h3>
              <p className="text-slate-600 text-sm px-6">Securely share your documents. We set up your software and clean up any past mess.</p>
            </div>

            <div className="relative text-center group">
              <div className="w-24 h-24 mx-auto bg-indigo-50 rounded-full flex items-center justify-center mb-6 border-4 border-white shadow-lg group-hover:scale-110 transition-transform duration-300">
                <Clock className="text-indigo-600" size={32} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">3. Monthly Reports</h3>
              <p className="text-slate-600 text-sm px-6">Relax. You receive accurate financial statements every month, on time, every time.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Us Section */}
      <section id="why-us" className="py-24 bg-slate-50 overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2 relative">
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-sky-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-blue-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
              <div className="bg-slate-900 rounded-3xl p-8 md:p-12 text-white relative shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500">
                <h3 className="text-2xl font-bold mb-6">HSB Standard</h3>
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0">
                      <ShieldCheck className="text-sky-400" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg">Precision</h4>
                      <p className="text-slate-400 text-sm">We treat your data with the highest level of accuracy and confidentiality.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0">
                      <Phone className="text-sky-400" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg">Responsiveness</h4>
                      <p className="text-slate-400 text-sm">We are always just a call or email away when you have questions.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:w-1/2">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Your Partner in Financial Success</h2>
              <p className="text-slate-600 text-lg mb-6 leading-relaxed">
                At <span className="font-semibold text-sky-700">HSB Accounting & Advisory</span>, we understand that behind every number is a business decision. 
                We don't just record history; we help you write the future of your business.
              </p>
              <button 
                  onClick={() => scrollToSection('contact')}
                  className="text-sky-600 font-bold hover:text-sky-700 flex items-center gap-2 group mt-4"
              >
                Let's discuss your needs <ChevronRight className="group-hover:translate-x-1 transition-transform" size={20} />
              </button>
            </div>
          </div>
        </div>
      </section>

      <ContactForm />

      <Testimonials />

      {/* FAQ Section */}
      <section id="faq" className="py-24 bg-white">
        <div className="container mx-auto px-6 max-w-3xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
          </div>
          <div className="bg-slate-50 rounded-2xl shadow-sm border border-slate-100 p-8">
            <FAQItem 
              question="What accounting software do you work with?"
              answer="We primarily work with QuickBooks Online and Xero, as they offer the best cloud-based features for modern businesses. However, we are also experienced with Wave, FreshBooks, and Excel-based systems."
            />
            <FAQItem 
              question="Do you work with startups?"
              answer="Absolutely. We love helping startups set up their financial foundation correctly from day one. We can help you choose the right entity structure, software, and chart of accounts."
            />
            <FAQItem 
              question="How do I share my documents with you?"
              answer="Ask HSB to enable your email for the client portal. Sign in with that address to upload statements and receipts, or download reports shared with you."
            />
            <FAQItem 
              question="What is the difference between bookkeeping and advisory?"
              answer="Bookkeeping is the accurate recording of your day-to-day transactions. Advisory is using that data to help you plan for the future—budgeting, cash flow forecasting, and strategic growth planning."
            />
          </div>
        </div>
      </section>
    </>
  );
}