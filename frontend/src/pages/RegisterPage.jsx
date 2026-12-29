import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserPlus, User, Mail, Lock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await register(name, email, password);
      navigate('/profile');
    } catch (err) {
      setError(
        err.response?.data?.message || 'რეგისტრაცია ვერ მოხერხდა. სცადეთ თავიდან.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto flex max-w-md px-4 py-14 sm:px-6">
      <div className="w-full rounded-3xl border border-[#EADBC8] bg-white p-7 shadow-md sm:p-9">
        <div className="text-center">
          <h1 className="text-2xl font-extrabold text-[#2C2420]">რეგისტრაცია</h1>
          <p className="mt-1.5 text-sm text-[#6B5E57]">
            შექმენი უფასო ანგარიში და დაიწყე ქართული წიგნიერების მოგზაურობა
          </p>
        </div>

        {error && (
          <div className="mt-5 rounded-xl border border-[#FCA5A5] bg-[#FEE2E2]/70 p-3 text-xs font-semibold text-[#991B1B]">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-7 space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#2C2420]">
              სახელი და გვარი
            </label>
            <div className="relative">
              <User className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B5E57]" />
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="მაგ: ანა კალანდაძე"
                className="w-full rounded-xl border border-[#EADBC8] bg-[#FFFBF5] py-2.5 pl-10 pr-4 text-sm text-[#2C2420] focus:border-[#D95D39] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#2C2420]">
              ელ-ფოსტა
            </label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B5E57]" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.ge"
                className="w-full rounded-xl border border-[#EADBC8] bg-[#FFFBF5] py-2.5 pl-10 pr-4 text-sm text-[#2C2420] focus:border-[#D95D39] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#2C2420]">
              პაროლი
            </label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B5E57]" />
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="მინიმუმ 6 სიმბოლო"
                className="w-full rounded-xl border border-[#EADBC8] bg-[#FFFBF5] py-2.5 pl-10 pr-4 text-sm text-[#2C2420] focus:border-[#D95D39] focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-[#D95D39] py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#B84726] disabled:opacity-60"
          >
            <UserPlus className="h-4 w-4" />
            {submitting ? 'იტვირთება...' : 'ანგარიშის შექმნა'}
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-[#6B5E57]">
          უკვე გაქვს ანგარიში?{' '}
          <Link to="/login" className="font-bold text-[#D95D39] hover:underline">
            შედი სისტემაში
          </Link>
        </p>
      </div>
    </div>
  );
}
