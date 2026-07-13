import { motion } from 'framer-motion';
import { FaArrowRight, FaBed, FaShieldAlt, FaStar } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const highlights = [
  {
    title: 'Handpicked stays',
    description: 'Curated boutique hotels and premium resorts with verified guest reviews.',
    icon: FaBed,
  },
  {
    title: 'Secure checkout',
    description: 'Enjoy a frictionless booking journey backed by trusted authentication.',
    icon: FaShieldAlt,
  },
  {
    title: 'Rated by travelers',
    description: 'Real feedback helps you choose the perfect experience for every trip.',
    icon: FaStar,
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.15),_transparent_35%),linear-gradient(135deg,#f8fbff_0%,#eef4ff_50%,#fdf7ff_100%)] text-slate-900">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-8">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-blue-600">Hotel Haven</p>
          <h2 className="text-xl font-semibold">Plan your next escape</h2>
        </div>
        <nav className="flex items-center gap-3">
          <Link className="rounded-full border border-slate-200 bg-white/70 px-4 py-2 text-sm font-medium shadow-sm transition hover:border-blue-300 hover:text-blue-700" to="/login">
            Sign in
          </Link>
          <Link className="rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-700" to="/dashboard">
            Explore stays
          </Link>
        </nav>
      </header>

      <main className="mx-auto max-w-7xl px-6 pb-16 lg:px-8">
        <section className="grid items-center gap-8 rounded-[2rem] border border-white/80 bg-white/70 p-8 shadow-[0_20px_60px_rgba(15,23,42,0.08)] backdrop-blur lg:grid-cols-[1.15fr_0.85fr] lg:p-12">
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
            <span className="inline-flex rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700">
              Premium stays for modern travelers
            </span>
            <h1 className="mt-5 text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
              Book memorable stays with effortless comfort.
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">
              Discover exceptional hotels, flexible booking options, and a seamless experience designed for your next getaway.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-3 font-medium text-white transition hover:bg-blue-700" to="/login">
                Start booking <FaArrowRight />
              </Link>
              <Link className="rounded-full border border-slate-200 bg-white px-5 py-3 font-medium text-slate-700 transition hover:border-slate-300 hover:text-slate-900" to="/dashboard">
                View dashboard
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-6 text-sm text-slate-600">
              <div>
                <p className="text-2xl font-semibold text-slate-900">4.9/5</p>
                <p>Guest satisfaction</p>
              </div>
              <div>
                <p className="text-2xl font-semibold text-slate-900">120+</p>
                <p>Premium properties</p>
              </div>
              <div>
                <p className="text-2xl font-semibold text-slate-900">24/7</p>
                <p>Guest support</p>
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4, delay: 0.1 }} className="rounded-[1.5rem] bg-slate-900 p-6 text-white shadow-2xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-300">Upcoming stay</p>
                <p className="mt-1 text-2xl font-semibold">Oceanview Suite</p>
              </div>
              <span className="rounded-full bg-white/10 px-3 py-1 text-sm">Featured</span>
            </div>
            <div className="mt-8 rounded-2xl bg-white/10 p-4">
              <p className="text-sm text-slate-300">Included with your booking</p>
              <ul className="mt-3 space-y-3 text-sm text-slate-100">
                <li className="flex items-center gap-2"><FaStar /> Complimentary breakfast</li>
                <li className="flex items-center gap-2"><FaStar /> Flexible cancellation</li>
                <li className="flex items-center gap-2"><FaStar /> Airport transfer</li>
              </ul>
            </div>
            <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-300">
              “Comfort, luxury, and care in every detail.”
            </div>
          </motion.div>
        </section>

        <section className="mt-8 grid gap-4 md:grid-cols-3">
          {highlights.map(({ title, description, icon: Icon }) => (
            <div key={title} className="rounded-2xl border border-slate-200 bg-white/80 p-6 shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                <Icon />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-slate-900">{title}</h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">{description}</p>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}

