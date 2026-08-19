import { useState } from "react";
import { Calendar as CalendarIcon, Users, Ban, LogOut } from "lucide-react";

interface AdminDashboardProps {
  onLogout: () => void;
}

export default function AdminDashboard({ onLogout }: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<"bookings" | "schedule">("bookings");
  const [blockedDate, setBlockedDate] = useState("");
  const [blockedDatesList, setBlockedDatesList] = useState<string[]>([]);

  // Fake database values
  const [bookings] = useState([
    { id: "BKG-001", patient: "Sarah Jenkins", date: "2026-08-20", time: "09:00 AM", service: "General Consultation", status: "Confirmed" },
    { id: "BKG-002", patient: "Maria Garcia", date: "2026-08-20", time: "11:00 AM", service: "Specialist Review", status: "Confirmed" },
    { id: "BKG-003", patient: "Emily Chen", date: "2026-08-21", time: "02:00 PM", service: "Follow-up Visit", status: "Pending" },
    { id: "BKG-004", patient: "Jessica Taylor", date: "2026-08-23", time: "10:00 AM", service: "General Consultation", status: "Confirmed" },
  ]);

  const handleBlockDate = (e: React.FormEvent) => {
    e.preventDefault();
    if (blockedDate && !blockedDatesList.includes(blockedDate)) {
      setBlockedDatesList([...blockedDatesList, blockedDate]);
      setBlockedDate("");
      alert(`Date ${blockedDate} has been successfully blocked.`);
    }
  };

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
          <div className="bg-white p-6 rounded-3xl border border-zinc-200 shadow-sm">
            <h3 className="text-xl font-bold text-zinc-900 flex items-center gap-2 mb-6">
              <Ban className="w-5 h-5 text-rose-500" /> Block a Date
            </h3>
            <p className="text-sm text-zinc-600 mb-6">
              Select a date to block out. Patients will not be able to book any appointments on this day.
            </p>
            <form onSubmit={handleBlockDate} className="flex gap-4">
              <input
                type="date"
                required
                value={blockedDate}
                onChange={(e) => setBlockedDate(e.target.value)}
                className="flex-1 border border-zinc-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
              <button 
                type="submit"
                className="bg-zinc-900 text-white px-6 py-3 rounded-xl font-bold hover:bg-zinc-800 transition-colors"
              >
                Block Date
              </button>
            </form>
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
                    <span className="text-xs font-bold text-rose-600 uppercase tracking-wider">Blocked</span>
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
