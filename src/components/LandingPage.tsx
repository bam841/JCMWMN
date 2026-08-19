import { ArrowRight, CheckCircle2, Phone, MapPin, Clock } from "lucide-react";

interface LandingPageProps {
  onBookNow: () => void;
}

export default function LandingPage({ onBookNow }: LandingPageProps) {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative bg-zinc-900 text-white rounded-3xl overflow-hidden mb-12 py-20 px-6 sm:px-12 text-center md:text-left flex flex-col md:flex-row items-center gap-12 shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-teal-500/20 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="flex-1 relative z-10">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6 leading-tight">
            Compassionate Care for <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-teal-400">Every Woman</span>
          </h1>
          <p className="text-lg md:text-xl text-zinc-300 mb-8 max-w-2xl leading-relaxed">
            Welcome to JCM Women's Clinic. We provide comprehensive, personalized healthcare tailored to your unique needs in a comfortable and safe environment.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <button 
              onClick={onBookNow}
              className="w-full sm:w-auto bg-gradient-to-r from-blue-500 to-teal-400 text-white px-8 py-4 rounded-xl font-bold text-lg hover:opacity-90 transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-500/25"
            >
              Book an Appointment <ArrowRight className="w-5 h-5" />
            </button>
            <a href="#services" className="w-full sm:w-auto px-8 py-4 rounded-xl font-bold text-lg text-white border border-zinc-700 hover:bg-zinc-800 transition-all flex items-center justify-center">
              Our Services
            </a>
          </div>
        </div>
      </section>

      {/* Info Cards */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        <div className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm flex items-start gap-4">
          <div className="bg-blue-50 p-3 rounded-xl text-blue-600">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-zinc-900 mb-1">Opening Hours</h3>
            <p className="text-sm text-zinc-600">Mon-Fri: 9:00 AM - 5:00 PM<br/>Sat: 9:00 AM - 1:00 PM</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm flex items-start gap-4">
          <div className="bg-teal-50 p-3 rounded-xl text-teal-600">
            <MapPin className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-zinc-900 mb-1">Location</h3>
            <p className="text-sm text-zinc-600">123 Health Ave, Medical District<br/>Quezon City, Metro Manila</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm flex items-start gap-4">
          <div className="bg-amber-50 p-3 rounded-xl text-amber-600">
            <Phone className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-zinc-900 mb-1">Contact Us</h3>
            <p className="text-sm text-zinc-600">Emergency: +63 900 123 4567<br/>Clinic: (02) 8123 4567</p>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="services" className="mb-12">
        <h2 className="text-3xl font-serif font-bold text-zinc-900 mb-8 text-center">Why Choose JCM Women's Clinic?</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {[
            "Expert Specialists in Women's Health",
            "Modern, State-of-the-art Facilities",
            "Confidential & Comforting Environment",
            "Holistic & Personalized Care Plans",
            "Easy Online Booking System",
            "Comprehensive Diagnostic Services"
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-3 bg-zinc-50 p-4 rounded-xl border border-zinc-100">
              <CheckCircle2 className="w-5 h-5 text-teal-500 flex-shrink-0" />
              <span className="font-medium text-zinc-700">{item}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
