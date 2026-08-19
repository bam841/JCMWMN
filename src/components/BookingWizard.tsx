import { useState } from "react";
import { 
  Calendar as CalendarIcon, 
  Clock, 
  Stethoscope, 
  User, 
  ChevronRight, 
  ChevronLeft, 
  Check, 
  AlertCircle,
  Activity
} from "lucide-react";

function toLocalYMD(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export default function BookingWizard() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // --- Step 1 States (Service Selection) ---
  const [selectedService, setSelectedService] = useState<string | null>(null);

  // --- Step 2 States (Date & Time) ---
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());

  // --- Step 3 States (Patient Info) ---
  const [patientName, setPatientName] = useState("");
  const [patientEmail, setPatientEmail] = useState("");
  const [patientPhone, setPatientPhone] = useState("");
  const [reason, setReason] = useState("");

  const services = [
    { id: "general", name: "General Consultation", price: "₱1,000", desc: "Standard checkup and medical advice.", icon: Stethoscope },
    { id: "specialist", name: "Specialist Review", price: "₱2,500", desc: "Detailed review by a specialized doctor.", icon: User },
    { id: "followup", name: "Follow-up Visit", price: "₱800", desc: "Routine check after previous treatments.", icon: Activity },
  ];

  const timeSlots = ["09:00 AM", "10:00 AM", "11:00 AM", "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM"];

  // Calendar helpers
  const getDaysInMonth = (month: number, year: number) => new Date(year, month + 1, 0).getDate();
  const getFirstDayOfMonth = (month: number, year: number) => new Date(year, month, 1).getDay();

  const handlePrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
    setSelectedDate(null);
    setSelectedSlot(null);
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
    setSelectedDate(null);
    setSelectedSlot(null);
  };

  const handleDateClick = (day: number) => {
    const date = new Date(currentYear, currentMonth, day);
    const today = new Date();
    today.setHours(0,0,0,0);
    if (date < today) return;
    setSelectedDate(date);
    setSelectedSlot(null);
  };

  const validateStep = (nextStep: number) => {
    setError(null);
    if (step === 1 && nextStep > 1) {
      if (!selectedService) {
        setError("Please select a service.");
        return;
      }
    }
    if (step === 2 && nextStep > 2) {
      if (!selectedDate) {
        setError("Please pick an appointment date.");
        return;
      }
      if (!selectedSlot) {
        setError("Please choose a time slot.");
        return;
      }
    }
    if (step === 3 && nextStep > 3) {
      if (!patientName.trim() || !patientEmail.trim() || !patientPhone.trim()) {
        setError("Please fill in all contact details.");
        return;
      }
    }
    setStep(nextStep);
  };

  const handleSubmitBooking = async () => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setStep(4);
    }, 1500);
  };

  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const daysInMonth = getDaysInMonth(currentMonth, currentYear);
  const firstDayIndex = getFirstDayOfMonth(currentMonth, currentYear);
  const calendarCells = [];
  for (let i = 0; i < firstDayIndex; i++) calendarCells.push(null);
  for (let i = 1; i <= daysInMonth; i++) calendarCells.push(i);

  return (
    <div className="w-full max-w-4xl mx-auto rounded-3xl border border-zinc-200 bg-white p-6 md:p-10 shadow-2xl relative overflow-hidden">
      {/* Glow Effects */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-teal-500/5 rounded-full blur-[100px] pointer-events-none" />

      {step < 4 && (
        <div className="mb-10 relative z-10">
          <div className="flex items-center justify-between text-xs font-semibold text-zinc-500 uppercase tracking-widest mb-4">
            <span>Step {step} of 3</span>
            <span className="text-blue-600 font-serif italic">JCM Women's Clinic</span>
          </div>
          <div className="flex gap-2">
            {[1, 2, 3].map((s) => (
              <div 
                key={s} 
                className={`h-1.5 flex-grow rounded-full transition-all duration-300 ${
                  s <= step ? "bg-gradient-to-r from-blue-500 to-teal-400" : "bg-zinc-200"
                }`}
              />
            ))}
          </div>
        </div>
      )}

      {error && (
        <div className="mb-6 p-4 rounded-xl border border-rose-500/20 bg-rose-500/10 text-rose-500 text-sm flex items-center gap-3 relative z-10">
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="relative z-10">
        {step === 1 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-serif font-bold text-zinc-900 flex items-center gap-2 mb-2">
              <Stethoscope className="w-6 h-6 text-blue-600" />
              Choose a Service
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {services.map((svc) => (
                <button
                  key={svc.id}
                  onClick={() => setSelectedService(svc.id)}
                  className={`p-5 rounded-2xl border text-left transition-all relative ${
                    selectedService === svc.id
                      ? "border-blue-400 bg-blue-50 text-zinc-900 shadow-md shadow-blue-500/10"
                      : "border-zinc-200 bg-zinc-50 hover:bg-zinc-100 text-zinc-600"
                  }`}
                >
                  {selectedService === svc.id && (
                    <div className="absolute top-4 right-4 p-1 rounded-full bg-blue-500 text-white">
                      <Check className="w-3 h-3" />
                    </div>
                  )}
                  <svc.icon className={`w-8 h-8 mb-4 ${selectedService === svc.id ? 'text-blue-500' : 'text-zinc-400'}`} />
                  <h3 className="font-bold text-zinc-900 mb-1">{svc.name}</h3>
                  <p className="text-xs leading-relaxed mb-4">{svc.desc}</p>
                  <div className="font-bold text-blue-600">{svc.price}</div>
                </button>
              ))}
            </div>
            <div className="flex justify-end mt-8">
              <button
                onClick={() => validateStep(2)}
                className="bg-zinc-900 text-white px-6 py-3 rounded-xl font-semibold hover:bg-zinc-800 transition-colors flex items-center gap-2"
              >
                Next Step <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <h2 className="text-2xl font-serif font-bold text-zinc-900 flex items-center gap-2 mb-2">
              <CalendarIcon className="w-6 h-6 text-blue-600" />
              Select Date & Time
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-6">
              <div className="bg-zinc-50 border border-zinc-200 rounded-2xl p-4">
                <div className="flex items-center justify-between mb-4 px-2">
                  <h3 className="font-bold text-zinc-900">
                    {months[currentMonth]} {currentYear}
                  </h3>
                  <div className="flex gap-1">
                    <button onClick={handlePrevMonth} className="p-2 rounded-lg border bg-white hover:bg-zinc-100"><ChevronLeft className="w-4 h-4" /></button>
                    <button onClick={handleNextMonth} className="p-2 rounded-lg border bg-white hover:bg-zinc-100"><ChevronRight className="w-4 h-4" /></button>
                  </div>
                </div>
                <div className="grid grid-cols-7 gap-1 text-center text-xs font-semibold text-zinc-500 mb-2">
                  <span>Su</span><span>Mo</span><span>Tu</span><span>We</span><span>Th</span><span>Fr</span><span>Sa</span>
                </div>
                <div className="grid grid-cols-7 gap-1">
                  {calendarCells.map((day, idx) => {
                    if (day === null) return <div key={`empty-${idx}`} className="aspect-square" />;
                    const dateObj = new Date(currentYear, currentMonth, day);
                    const today = new Date();
                    today.setHours(0,0,0,0);
                    const isPast = dateObj < today;
                    const isSelected = selectedDate?.getDate() === day && selectedDate?.getMonth() === currentMonth;
                    return (
                      <button
                        key={`day-${day}`}
                        disabled={isPast}
                        onClick={() => handleDateClick(day)}
                        className={`aspect-square rounded-xl flex items-center justify-center text-sm font-semibold transition-all ${
                          isPast ? "text-zinc-300 cursor-not-allowed" :
                          isSelected ? "bg-gradient-to-r from-blue-500 to-teal-400 text-white shadow-lg" :
                          "bg-white border hover:bg-zinc-100 text-zinc-700"
                        }`}
                      >
                        {day}
                      </button>
                    );
                  })}
                </div>
              </div>
              <div>
                <h3 className="font-bold text-zinc-900 mb-4">Available Time Slots</h3>
                {selectedDate ? (
                  <div className="grid grid-cols-2 gap-3">
                    {timeSlots.map((time) => (
                      <button
                        key={time}
                        onClick={() => setSelectedSlot(time)}
                        className={`p-3 rounded-xl border text-center font-semibold transition-all ${
                          selectedSlot === time
                            ? "border-blue-400 bg-blue-50 text-blue-700"
                            : "border-zinc-200 hover:bg-zinc-50 text-zinc-600"
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="border border-dashed border-zinc-200 rounded-xl p-8 text-center text-zinc-500 text-sm">
                    Select a date first.
                  </div>
                )}
              </div>
            </div>
            <div className="flex justify-between mt-8">
              <button onClick={() => setStep(1)} className="text-zinc-500 font-semibold px-4 py-2 hover:text-zinc-900 transition-colors">Back</button>
              <button onClick={() => validateStep(3)} className="bg-zinc-900 text-white px-6 py-3 rounded-xl font-semibold hover:bg-zinc-800 transition-colors flex items-center gap-2">
                Next Step <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <h2 className="text-2xl font-serif font-bold text-zinc-900 flex items-center gap-2 mb-6">
              <User className="w-6 h-6 text-blue-600" />
              Patient Information
            </h2>
            <div className="space-y-4 max-w-lg">
              <div>
                <label className="block text-sm font-semibold text-zinc-700 mb-1">Full Name</label>
                <input type="text" value={patientName} onChange={(e) => setPatientName(e.target.value)} className="w-full border border-zinc-200 rounded-xl p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none" placeholder="Jane Doe" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-zinc-700 mb-1">Email Address</label>
                <input type="email" value={patientEmail} onChange={(e) => setPatientEmail(e.target.value)} className="w-full border border-zinc-200 rounded-xl p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none" placeholder="jane@example.com" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-zinc-700 mb-1">Phone Number</label>
                <input type="tel" value={patientPhone} onChange={(e) => setPatientPhone(e.target.value)} className="w-full border border-zinc-200 rounded-xl p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none" placeholder="+63 900 000 0000" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-zinc-700 mb-1">Reason for Visit (Optional)</label>
                <textarea value={reason} onChange={(e) => setReason(e.target.value)} className="w-full border border-zinc-200 rounded-xl p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none" rows={3} placeholder="Briefly describe any symptoms or concerns..." />
              </div>
            </div>
            <div className="flex justify-between mt-8">
              <button onClick={() => setStep(2)} className="text-zinc-500 font-semibold px-4 py-2 hover:text-zinc-900 transition-colors">Back</button>
              <button onClick={handleSubmitBooking} disabled={loading} className="bg-gradient-to-r from-blue-500 to-teal-400 text-white px-8 py-3 rounded-xl font-bold shadow-lg hover:opacity-90 transition-opacity flex items-center gap-2">
                {loading ? "Confirming..." : "Confirm Booking"}
              </button>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="text-center py-12">
            <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6 text-emerald-500">
              <Check className="w-10 h-10" />
            </div>
            <h2 className="text-3xl font-serif font-bold text-zinc-900 mb-4">Booking Confirmed!</h2>
            <p className="text-zinc-600 max-w-md mx-auto mb-8">
              Thank you, {patientName}. Your appointment for {selectedDate?.toLocaleDateString()} at {selectedSlot} has been successfully scheduled.
            </p>
            <button onClick={() => {
              setStep(1);
              setSelectedService(null);
              setSelectedDate(null);
              setSelectedSlot(null);
              setPatientName(""); setPatientEmail(""); setPatientPhone(""); setReason("");
            }} className="border border-zinc-200 text-zinc-700 px-6 py-2 rounded-xl font-semibold hover:bg-zinc-50 transition-colors">
              Book Another Appointment
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
