import { useState } from "react";
import BookingWizard from "./components/BookingWizard";
import LandingPage from "./components/LandingPage";
import AdminLogin from "./components/AdminLogin";
import AdminDashboard from "./components/AdminDashboard";

function App() {
  const [view, setView] = useState<"home" | "booking" | "adminLogin" | "adminDashboard">("home");

  return (
    <div className="min-h-screen bg-zinc-50 font-sans flex flex-col">
      {/* Simple Header */}
      <header className="bg-white border-b border-zinc-200 py-4 px-6 sm:px-12 flex items-center justify-between sticky top-0 z-50">
        <div 
          className="text-xl font-serif font-bold text-zinc-900 cursor-pointer"
          onClick={() => setView("home")}
        >
          JCM <span className="text-blue-600">Women's Clinic</span>
        </div>
        <nav className="hidden sm:flex items-center gap-6 text-sm font-semibold text-zinc-600">
          <button onClick={() => setView("home")} className="hover:text-blue-600 transition-colors">Home</button>
          {view === "home" && <a href="#services" className="hover:text-blue-600 transition-colors">Services</a>}
          <button 
            onClick={() => setView("booking")}
            className="bg-zinc-900 text-white px-5 py-2 rounded-lg hover:bg-zinc-800 transition-colors"
          >
            Book Now
          </button>
        </nav>
      </header>

      <main className="flex-grow w-full max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        {view === "home" && <LandingPage onBookNow={() => setView("booking")} />}
        {view === "booking" && <BookingWizard />}
        {view === "adminLogin" && <AdminLogin onLoginSuccess={() => setView("adminDashboard")} />}
        {view === "adminDashboard" && <AdminDashboard onLogout={() => setView("home")} />}
      </main>

      {/* Footer with Admin Link */}
      <footer className="bg-white border-t border-zinc-200 py-6 mt-auto">
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center text-xs text-zinc-500 font-semibold">
          <p>© {new Date().getFullYear()} JCM Women's Clinic. All rights reserved.</p>
          <button 
            onClick={() => setView("adminLogin")}
            className="hover:text-zinc-900 transition-colors"
          >
            Admin Portal
          </button>
        </div>
      </footer>
    </div>
  );
}

export default App;
