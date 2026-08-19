import BookingWizard from "./components/BookingWizard";

function App() {
  return (
    <div className="min-h-screen bg-zinc-50 py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-serif font-bold text-zinc-900 mb-4">JCM Women's Clinic</h1>
          <p className="text-lg text-zinc-600 max-w-2xl mx-auto">
            Book your appointment online. Select a service, choose a convenient time, and we'll see you soon.
          </p>
        </div>
        
        <BookingWizard />
      </div>
    </div>
  );
}

export default App;
