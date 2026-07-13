import { useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { Link, useNavigate } from 'react-router-dom';
import { FaHotel, FaLock, FaUser } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const navigate = useNavigate();
  const { register, handleSubmit } = useForm();
  const [loading, setLoading] = useState(false);
  const { setAccessToken, setUser } = useAuth();

  const onSubmit = async (values) => {
    if (!values.email?.trim() || !values.password?.trim()) {
      toast.error('Please enter an email and password.');
      return;
    }

    setLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 600));

      localStorage.setItem('accessToken', 'demo-access-token');
      localStorage.setItem('refreshToken', 'demo-refresh-token');
      localStorage.setItem('demoUser', values.email.trim());
      setAccessToken('demo-access-token');
      setUser({ name: values.email.trim(), roles: ['HotelManager'] });

      toast.success('Welcome back!');
      navigate('/dashboard');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[linear-gradient(135deg,#eff6ff_0%,#f8fafc_45%,#fdf2f8_100%)] px-4 py-10">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-[0_20px_60px_rgba(15,23,42,0.12)] lg:grid-cols-[0.95fr_1.05fr]">
        <div className="hidden bg-slate-900 p-8 text-white lg:flex lg:flex-col lg:justify-between">
          <div>
            <div className="flex items-center gap-3 text-lg font-semibold">
              <FaHotel /> Hotel Haven
            </div>
            <h1 className="mt-8 text-3xl font-semibold leading-tight">
              Unlock the perfect stay with one secure login.
            </h1>
            <p className="mt-4 max-w-md text-sm leading-7 text-slate-300">
              Manage reservations, explore curated destinations, and access your booking dashboard whenever you need it.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/10 p-4 text-sm text-slate-200">
            <p className="font-medium">Why guests love it</p>
            <p className="mt-2">Fast access, trusted security, and helpful support at every step.</p>
          </div>
        </div>

        <div className="p-8 sm:p-10">
          <div className="mb-8">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">Welcome back</p>
            <h2 className="mt-2 text-3xl font-semibold text-slate-900">Sign in to continue</h2>
            <p className="mt-2 text-sm text-slate-600">Use your account details to access your bookings.</p>
          </div>

          <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
            <label className="block text-sm font-medium text-slate-700">
              Email address
              <div className="mt-2 flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-3">
                <FaUser className="text-slate-400" />
                <input
                  className="w-full border-none bg-transparent outline-none"
                  placeholder="you@example.com"
                  type="email"
                  {...register('email', { required: true })}
                />
              </div>
            </label>

            <label className="block text-sm font-medium text-slate-700">
              Password
              <div className="mt-2 flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-3">
                <FaLock className="text-slate-400" />
                <input
                  className="w-full border-none bg-transparent outline-none"
                  placeholder="Enter your password"
                  type="password"
                  {...register('password', { required: true })}
                />
              </div>
            </label>

            <button
              className="w-full rounded-2xl bg-blue-600 px-4 py-3 font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-70"
              disabled={loading}
              type="submit"
            >
              {loading ? 'Signing in...' : 'Sign in'}
            </button>
          </form>

          <div className="mt-6 text-center text-sm text-slate-500">
            New to Hotel Haven?{' '}
            <Link className="font-semibold text-blue-600 hover:text-blue-700" to="/">
              Explore stays
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

