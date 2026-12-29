import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function SectionHeader({ title, subtitle, actionTo, actionLabel }) {
  return (
    <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
      <div>
        <h2 className="text-2xl font-extrabold tracking-tight text-[#2C2420] sm:text-3xl">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-1.5 text-sm text-[#6B5E57] sm:text-base">{subtitle}</p>
        )}
      </div>
      {actionTo && actionLabel && (
        <Link
          to={actionTo}
          className="inline-flex items-center gap-1.5 text-sm font-bold text-[#D95D39] transition-colors hover:text-[#B84726]"
        >
          {actionLabel}
          <ArrowRight className="h-4 w-4" />
        </Link>
      )}
    </div>
  );
}
