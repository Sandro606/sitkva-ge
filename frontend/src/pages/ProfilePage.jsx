import { Award, BookOpen, Flame, Sparkles, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { userProfileData } from '../data/sampleData';

export default function ProfilePage() {
  const { user } = useAuth();

  const stats = [
    { label: 'ქულები', value: user?.points ?? 0, icon: Sparkles, color: 'text-[#D95D39] bg-[#FFE4D1]' },
    { label: 'დღიური სერია', value: `${user?.streakDays ?? 0} დღე`, icon: Flame, color: 'text-[#D97706] bg-[#FEF3C7]' },
    { label: 'წაკითხული', value: `${userProfileData.completedStories} მოთხრობა`, icon: BookOpen, color: 'text-[#2D6A4F] bg-[#D1FAE5]' },
    { label: 'ნასწავლი სიტყვა', value: userProfileData.learnedWords, icon: Award, color: 'text-[#0077A8] bg-[#E0F2FE]' },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-[#EADBC8] bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:p-8">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#D95D39] text-2xl font-extrabold text-white">
            {user?.name?.charAt(0) || 'მ'}
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-[#2C2420]">{user?.name}</h1>
            <p className="text-sm text-[#6B5E57]">{user?.email}</p>
            <span className="mt-1.5 inline-block rounded-full bg-[#F7EFE5] px-3 py-0.5 text-xs font-bold text-[#D95D39]">
              {user?.level || 'დამწყები'}
            </span>
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="rounded-2xl border border-[#EADBC8] bg-white p-5 shadow-sm"
            >
              <div className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${stat.color}`}>
                <Icon className="h-5 w-5" />
              </div>
              <p className="mt-3 text-2xl font-extrabold text-[#2C2420]">{stat.value}</p>
              <p className="text-xs font-semibold text-[#6B5E57]">{stat.label}</p>
            </div>
          );
        })}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-[#EADBC8] bg-white p-6 lg:col-span-5">
          <h2 className="text-lg font-extrabold text-[#2C2420]">მიღწევები</h2>
          <div className="mt-4 space-y-3">
            {userProfileData.badges.map((badge) => (
              <div
                key={badge.id}
                className="flex items-start gap-3 rounded-xl bg-[#FFFBF5] p-3.5 border border-[#F7EFE5]"
              >
                <Award className="mt-0.5 h-5 w-5 shrink-0 text-[#F59E0B]" />
                <div>
                  <p className="text-sm font-bold text-[#2C2420]">{badge.title}</p>
                  <p className="text-xs text-[#6B5E57]">{badge.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-[#EADBC8] bg-white p-6 lg:col-span-7">
          <h2 className="text-lg font-extrabold text-[#2C2420]">ბოლო აქტივობა</h2>
          <div className="mt-4 space-y-3">
            {userProfileData.recentActivity.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-4 rounded-xl bg-[#FFFBF5] p-3.5 border border-[#F7EFE5]"
              >
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#2D6A4F]" />
                  <div>
                    <p className="text-sm font-semibold text-[#2C2420]">{item.action}</p>
                    <p className="text-xs text-[#6B5E57]">{item.time}</p>
                  </div>
                </div>
                <span className="shrink-0 rounded-full bg-[#D1FAE5] px-3 py-1 text-xs font-bold text-[#2D6A4F]">
                  {item.score}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
