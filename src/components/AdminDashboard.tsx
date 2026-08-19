import { useState } from "react";
import { Calendar as CalendarIcon, Users, Ban, LogOut, ChevronLeft, ChevronRight } from "lucide-react";

interface AdminDashboardProps {
  onLogout: () => void;
}

function toLocalYMD(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export default function AdminDashboard({ onLogout }: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<"bookings" | "schedule">("bookings");
  const [blockedDatesList, setBlockedDatesList] = useState<string[]>([]);
  
  // Calendar states
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  // Fake database values
  const [bookings] = useState([
    { id: "BKG-001", patient: "Sarah Jenkins", date: "2026-08-20", time: "09:00 AM", service: "General Consultation", status: "Confirmed" },
    { id: "BKG-002", patient: "Maria Garcia", date: "2026-08-20", time: "11:00 AM", service: "Specialist Review", status: "Confirmed" },
    { id: "BKG-003", patient: "Emily Chen", date: "2026-08-21", time: "02:00 PM", service: "Follow-up Visit", status: "Pending" },
    { id: "BKG-004", patient: "Jessica Taylor", date: "2026-08-23", time: "10:00 AM", service: "General Consultation", status: "Confirmed" },
  ]);

  const handleBlockDate = () => {
    if (selectedDate) {
      const dateStr = toLocalYMD(selectedDate);
      if (!blockedDatesList.includes(dateStr)) {
        setBlockedDatesList([...blockedDatesList, dateStr]);
        setSelectedDate(null);
        alert(`Date ${dateStr} has been successfully blocked.`);
      } else {
        alert(`Date ${dateStr} is already blocked.`);
      }
    }
  };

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
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
    setSelectedDate(null);
  };

  const handleDateClick = (day: number) => {
    const date = new Date(currentYear, currentMonth, day);
    setSelectedDate(date);
  };

  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const daysInMonth = getDaysInMonth(currentMonth, currentYear);
  const firstDayIndex = getFirstDayOfMonth(currentMonth, currentYear);
  const calendarCells = [];
  for (let i = 0; i < firstDayIndex; i++) calendarCells.push(null);
  for (let i = 1; i <= daysInMonth; i++) calendarCells.push(i);

  return (
    <div className="w-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-serif font-bold text-zinc-900">Admin Dashboard</h1>
          <p className="text-zinc-500">Manage your clinic schedule and appointments</p>
        </div>
        <button 
          onClick={onLogout}
          className="flex items-center gap-2 text-zinc-600 hover:text-rose-600 font-semibold transition-colors bg-white border border-zinc-200 px-4 py-2 rounded-xl shadow-sm"
        >
          <LogOut className="w-4 h-4" /> Sign Out
        </button>
      </div>

      <div className="flex gap-4 mb-8">
        <button
          onClick={() => setActiveTab("bookings")}
          className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all ${
            activeTab === "bookings" 
              ? "bg-blue-600 text-white shadow-md shadow-blue-500/20" 
              : "bg-white border border-zinc-200 text-zinc-600 hover:bg-zinc-50"
          }`}
        >
          <Users className="w-5 h-5" /> All Bookings
        </button>
        <button
          onClick={() => setActiveTab("schedule")}
          className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all ${
            activeTab === "schedule" 
              ? "bg-blue-600 text-white shadow-md shadow-blue-500/20" 
              : "bg-white border border-zinc-200 text-zinc-600 hover:bg-zinc-50"
          }`}
        >
          <CalendarIcon className="w-5 h-5" /> Manage Schedule
        </button>
      </div>

      {activeTab === "bookings" && (
        <div className="bg-white rounded-3xl border border-zinc-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-zinc-50 border-b border-zinc-200">
                  <th className="p-4 font-bold text-zinc-700 text-sm">Booking ID</th>
                  <th className="p-4 font-bold text-zinc-700 text-sm">Patient Name</th>
                  <th className="p-4 font-bold text-zinc-700 text-sm">Date & Time</th>
                  <th className="p-4 font-bold text-zinc-700 text-sm">Service</th>
                  <th className="p-4 font-bold text-zinc-700 text-sm">Status</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((booking) => (
                  <tr key={booking.id} className="border-b border-zinc-100 hover:bg-zinc-50/50">
                    <td className="p-4 text-sm font-medium text-zinc-500">{booking.id}</td>
                    <td className="p-4 font-bold text-zinc-900">{booking.patient}</td>
                    <td className="p-4 text-sm text-zinc-600">
                      <div>{booking.date}</div>
                      <div className="text-zinc-500">{booking.time}</div>
                    </td>
                    <td className="p-4 text-sm text-zinc-700">{booking.service}</td>
                    <td className="p-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                        booking.status === "Confirmed" ? "bg-teal-100 text-teal-700" : "bg-amber-100 text-amber-700"
                      }`}>
                        {booking.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === "schedule" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white p-6 rounded-3xl border border-zinc-200 shadow-sm flex flex-col">
            <h3 className="text-xl font-bold text-zinc-900 flex items-center gap-2 mb-2">
              <Ban className="w-5 h-5 text-rose-500" /> Block a Date
            </h3>
            <p className="text-sm text-zinc-600 mb-6">
              Select a date on the calendar below to block out. Patients will not be able to book any appointments on this day.
            </p>
            
            <div className="bg-zinc-50 border border-zinc-200 rounded-2xl p-4 flex-1">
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
                  const dateStr = toLocalYMD(dateObj);
                  const isBlocked = blockedDatesList.includes(dateStr);
                  
                  const isSelected = selectedDate?.getDate() === day && selectedDate?.getMonth() === currentMonth;
                  
                  return (
                    <button
                      key={`day-${day}`}
                      onClick={() => handleDateClick(day)}
                      className={`aspect-square rounded-xl flex items-center justify-center text-sm font-semibold transition-all relative ${
                        isBlocked ? "bg-rose-50 text-rose-600 border border-rose-200" :
                        isSelected ? "bg-gradient-to-r from-blue-500 to-teal-400 text-white shadow-lg" :
                        "bg-white border hover:bg-zinc-100 text-zinc-700"
                      }`}
                    >
                      {day}
                      {isBlocked && <div className="absolute top-1 right-1 w-1.5 h-1.5 bg-rose-500 rounded-full" />}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button 
                onClick={handleBlockDate}
                disabled={!selectedDate || blockedDatesList.includes(selectedDate ? toLocalYMD(selectedDate) : "")}
                className="bg-zinc-900 text-white px-6 py-3 rounded-xl font-bold hover:bg-zinc-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Block Selected Date
              </button>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-zinc-200 shadow-sm">
            <h3 className="text-xl font-bold text-zinc-900 mb-6">Blocked Dates</h3>
            {blockedDatesList.length === 0 ? (
              <div className="text-center p-8 bg-zinc-50 border border-dashed border-zinc-200 rounded-xl text-zinc-500 text-sm">
                No dates are currently blocked.
              </div>
            ) : (
              <ul className="space-y-3">
                {blockedDatesList.map((date) => (
                  <li key={date} className="flex items-center justify-between p-4 rounded-xl border border-rose-100 bg-rose-50">
                    <span className="font-semibold text-rose-900">{date}</span>
                    <button 
                      onClick={() => setBlockedDatesList(blockedDatesList.filter(d => d !== date))}
                      className="text-xs font-bold text-rose-600 uppercase tracking-wider hover:underline"
                    >
                      Unblock
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
