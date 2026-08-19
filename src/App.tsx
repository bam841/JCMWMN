import { useState } from "react";
import BookingWizard from "./components/BookingWizard";
import LandingPage from "./components/LandingPage";

function App() {
  const [showBooking, setShowBooking] = useState(false);

  return (
    <div className="min-h-screen bg-zinc-50 font-sans">
      {/* Simple Header */}
      <header className="bg-white border-b border-zinc-200 py-4 px-6 sm:px-12 flex items-center justify-between sticky top-0 z-50">
        <div 
          className="text-xl font-serif font-bold text-zinc-900 cursor-pointer"
          onClick={() => setShowBooking(false)}
        >
          JCM <span className="text-blue-600">Women's Clinic</span>
        </div>
        <nav className="hidden sm:flex items-center gap-6 text-sm font-semibold text-zinc-600">
          <button onClick={() => setShowBooking(false)} className="hover:text-blue-600 transition-colors">Home</button>
          <a href="#services" onClick={() => setShowBooking(false)} className="hover:text-blue-600 transition-colors">Services</a>
          <button 
            onClick={() => setShowBooking(true)}
            className="bg-zinc-900 text-white px-5 py-2 rounded-lg hover:bg-zinc-800 transition-colors"
          >
            Book Now
          </button>
        </nav>
      </header>

      <main className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        {showBooking ? (
          <BookingWizard />
        ) : (
          <LandingPage onBookNow={() => setShowBooking(true)} />
        )}
      </main>
    </div>
  );
}

export default App;
