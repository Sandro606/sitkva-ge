import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { BookOpen, Menu, X, User, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const navLinks = [
  { to: '/', label: 'მთავარი' },
  { to: '/stories', label: 'მოთხრობები' },
  { to: '/dictionary', label: 'ლექსიკონი' },
  { to: '/quizzes', label: 'ქვიზები' },
  { to: '/ai-story', label: 'AI მოთხრობა' },
  { to: '/profile', label: 'პროფილი' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setMobileOpen(false);
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#EADBC8] bg-[#FFFBF5]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand + TBC Logo Placeholder */}
        <div className="flex items-center gap-4">
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D95D39] text-white shadow-sm transition-transform group-hover:scale-105">
              <BookOpen className="h-5 w-5" />
            </div>
            <div>
              <span className="text-xl font-extrabold tracking-tight text-[#2C2420]">
                სიტყვა<span className="text-[#D95D39]">.ge</span>
              </span>
              <p className="hidden text-[11px] font-medium text-[#6B5E57] sm:block">
                ქართული წიგნიერების პლატფორმა
              </p>
            </div>
          </Link>

          {/* Official TBC Education Logo */}
          <div className="flex items-center border-l border-[#EADBC8] pl-3 sm:pl-4">
            <a
              href="https://www.tbceducation.ge/"
              target="_blank"
              rel="noopener noreferrer"
              title="TBC Education"
              className="flex items-center transition-opacity hover:opacity-80"
            >
              <img
                src="https://en.wikipedia.org/wiki/Special:FilePath/TBC_Bank_logo.svg"
                alt="TBC"
                className="h-6 w-auto object-contain sm:h-7"
              />
            </a>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `rounded-xl px-3.5 py-2 text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-[#F7EFE5] text-[#D95D39]'
                    : 'text-[#5A4E48] hover:bg-[#F7EFE5]/70 hover:text-[#2C2420]'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Auth Actions */}
        <div className="hidden items-center gap-2.5 lg:flex">
          {user ? (
            <>
              <Link
                to="/profile"
                className="rounded-xl bg-[#F7EFE5] px-3.5 py-2 text-sm font-semibold text-[#2C2420]"
              >
                {user.name}
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#EADBC8] px-3.5 py-2 text-sm font-semibold text-[#5A4E48] hover:bg-[#F7EFE5]"
              >
                <LogOut className="h-4 w-4" />
                გასვლა
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="rounded-xl px-4 py-2 text-sm font-semibold text-[#2C2420] transition-colors hover:bg-[#F7EFE5]"
              >
                შესვლა
              </Link>
              <Link
                to="/register"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#D95D39] px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#B84726] active:scale-[0.98]"
              >
                <User className="h-4 w-4" />
                რეგისტრაცია
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-xl p-2 text-[#2C2420] hover:bg-[#F7EFE5] lg:hidden"
          aria-label="მენიუს გახსნა"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#EADBC8] bg-[#FFFBF5] px-4 pb-5 pt-3 lg:hidden">
          <div className="mb-3 flex items-center justify-between rounded-xl bg-[#F7EFE5]/70 px-3 py-2">
            <span className="text-xs font-semibold text-[#6B5E57]">პარტნიორი:</span>
            <a
              href="https://www.tbceducation.ge/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center"
            >
              <img
                src="https://en.wikipedia.org/wiki/Special:FilePath/TBC_Bank_logo.svg"
                alt="TBC"
                className="h-5 w-auto object-contain"
              />
            </a>
          </div>
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-xl px-3.5 py-2.5 text-sm font-semibold ${
                    isActive
                      ? 'bg-[#F7EFE5] text-[#D95D39]'
                      : 'text-[#5A4E48] hover:bg-[#F7EFE5]/70'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
          <div className="mt-4 border-t border-[#EADBC8] pt-4">
            {user ? (
              <button
                type="button"
                onClick={handleLogout}
                className="w-full rounded-xl border border-[#EADBC8] py-2.5 text-center text-sm font-semibold text-[#2C2420]"
              >
                გასვლა ({user.name})
              </button>
            ) : (
              <div className="grid grid-cols-2 gap-2.5">
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl border border-[#EADBC8] py-2.5 text-center text-sm font-semibold text-[#2C2420]"
                >
                  შესვლა
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl bg-[#D95D39] py-2.5 text-center text-sm font-semibold text-white"
                >
                  რეგისტრაცია
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
