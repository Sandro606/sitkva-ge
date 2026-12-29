import { Link } from 'react-router-dom';
import { BookOpen } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-[#EADBC8] bg-[#F7EFE5]/60">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#D95D39] text-white">
              <BookOpen className="h-4 w-4" />
            </div>
            <div>
              <p className="text-base font-extrabold text-[#2C2420]">სიტყვა.ge</p>
              <p className="text-xs text-[#6B5E57]">
                ქართული ენისა და წიგნიერების თანამედროვე პლატფორმა
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-6 text-sm font-medium text-[#5A4E48]">
            <Link to="/stories" className="hover:text-[#D95D39]">
              მოთხრობები
            </Link>
            <Link to="/dictionary" className="hover:text-[#D95D39]">
              ლექსიკონი
            </Link>
            <Link to="/quizzes" className="hover:text-[#D95D39]">
              ქვიზები
            </Link>
            <Link to="/profile" className="hover:text-[#D95D39]">
              პროფილი
            </Link>
          </div>
        </div>

        <div className="mt-8 border-t border-[#EADBC8] pt-6 text-center text-xs text-[#6B5E57] sm:text-left">
          © {new Date().getFullYear()} სიტყვა.ge — ყველა უფლება დაცულია.
        </div>
      </div>
    </footer>
  );
}
