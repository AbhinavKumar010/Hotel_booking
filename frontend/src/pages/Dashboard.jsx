import { motion } from 'framer-motion';
import { FaBed, FaCalendarCheck, FaChartLine, FaConciergeBell, FaDoorOpen, FaUsers, FaUtensils } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';

const stats = [
  { label: 'Occupancy', value: '84%', detail: '+6% vs yesterday', icon: FaDoorOpen, accent: 'bg-emerald-50 text-emerald-600' },
  { label: 'Upcoming arrivals', value: '18', detail: '3 checked-in today', icon: FaCalendarCheck, accent: 'bg-blue-50 text-blue-600' },
  { label: 'Revenue', value: '$24.8k', detail: 'Forecast ahead of target', icon: FaChartLine, accent: 'bg-violet-50 text-violet-600' },
  { label: 'Guests served', value: '312', detail: '98% satisfaction', icon: FaUsers, accent: 'bg-amber-50 text-amber-600' },
];

const rooms = [
  {
    name: 'Oceanview Suite',
    price: '$320/night',
    status: 'Occupied',
    availability: 'Booked until 14 Jul',
    guest: 'Mina K.',
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80',
    details: ['King bed', 'Sea view', 'Breakfast included'],
  },
  {
    name: 'Garden Loft',
    price: '$210/night',
    status: 'Available',
    availability: 'Ready for check-in',
    guest: '—',
    image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=80',
    details: ['Queen bed', 'Balcony', 'Free parking'],
  },
  {
    name: 'Executive Room',
    price: '$180/night',
    status: 'Maintenance',
    availability: 'Cleaner scheduled',
    guest: '—',
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=80',
    details: ['Twin bed', 'Workspace', 'City view'],
  },
];

const tasks = [
  { title: 'Check-in briefing', time: '10:30 AM', icon: FaConciergeBell },
  { title: 'Restaurant prep', time: '12:00 PM', icon: FaUtensils },
  { title: 'Room readiness review', time: '3:00 PM', icon: FaBed },
];

export default function Dashboard() {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">Hotel Management</p>
            <h1 className="text-2xl font-semibold">Welcome back, {user?.name || 'Manager'}</h1>
          </div>
          <button
            className="rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-100"
            onClick={logout}
            type="button"
          >
            Sign out
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-8 lg:px-8">
        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {stats.map(({ label, value, detail, icon: Icon, accent }) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className={`flex h-11 w-11 items-center justify-center rounded-full ${accent}`}>
                <Icon />
              </div>
              <p className="mt-4 text-sm text-slate-500">{label}</p>
              <p className="mt-1 text-2xl font-semibold">{value}</p>
              <p className="mt-1 text-sm text-slate-500">{detail}</p>
            </motion.div>
          ))}
        </section>

        <section className="mt-8 grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">Room inventory</p>
                <h2 className="mt-2 text-xl font-semibold">Availability, pricing, and occupancy</h2>
              </div>
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-600">All systems normal</span>
            </div>

            <div className="mt-6 grid gap-4 lg:grid-cols-2">
              {rooms.map((room) => (
                <div key={room.name} className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
                  <img alt={room.name} className="h-40 w-full object-cover" src={room.image} />
                  <div className="p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-semibold text-slate-900">{room.name}</p>
                        <p className="text-sm text-slate-500">{room.price}</p>
                      </div>
                      <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${room.status === 'Available' ? 'bg-emerald-100 text-emerald-700' : room.status === 'Occupied' ? 'bg-blue-100 text-blue-700' : 'bg-amber-100 text-amber-700'}`}>
                        {room.status}
                      </span>
                    </div>

                    <p className="mt-3 text-sm text-slate-600">{room.availability}</p>
                    <p className="mt-1 text-sm text-slate-600">Guest: {room.guest}</p>

                    <ul className="mt-3 flex flex-wrap gap-2">
                      {room.details.map((detail) => (
                        <li key={detail} className="rounded-full bg-white px-2.5 py-1 text-xs text-slate-600 shadow-sm">
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-slate-900 p-6 text-white shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-400">Daily focus</p>
            <h2 className="mt-2 text-xl font-semibold">Priority actions</h2>
            <div className="mt-6 space-y-3">
              {tasks.map(({ title, time, icon: Icon }) => (
                <div key={title} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/10 px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10">
                      <Icon />
                    </div>
                    <div>
                      <p className="font-medium">{title}</p>
                      <p className="text-sm text-slate-300">{time}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
