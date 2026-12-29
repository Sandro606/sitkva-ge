import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Sparkles, Trophy, Search, ArrowRight } from 'lucide-react';
import { dictionaryData } from '../data/sampleData';
import apiClient from '../api/client';
import SectionHeader from '../components/SectionHeader';
import StoryCard from '../components/StoryCard';

const accents = [
  'from-[#FDE68A] to-[#FCA5A5]',
  'from-[#FED7AA] to-[#FDBA74]',
  'from-[#A7F3D0] to-[#6EE7B7]',
];

export default function HomePage() {
  const [featuredStories, setFeaturedStories] = useState([]);
  const wordOfTheDay = dictionaryData[0];

  useEffect(() => {
    apiClient
      .get('/stories?page=1&limit=3')
      .then((res) => {
        const mapped = (res.data.data || []).map((s, idx) => ({
          id: s._id,
          title: s.title,
          author: s.authorName || s.author?.name || 'ავტორი',
          category: s.topic || 'მოთხრობა',
          level: s.difficulty || 'დამწყები',
          readingTime: '5 წთ',
          excerpt: s.content?.slice(0, 150) + (s.content?.length > 150 ? '...' : ''),
          publicationInfo: s.publicationInfo || '',
          sourceUrl: s.sourceUrl || '',
          isCatalog: Boolean(s.isCatalog),
          accent: accents[idx % accents.length],
        }));
        setFeaturedStories(mapped);
      })
      .catch(() => {
        setFeaturedStories([]);
      });
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-[#EADBC8] bg-gradient-to-b from-[#F7EFE5] to-[#FFFBF5] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#FFE4D1] px-3.5 py-1.5 text-xs font-bold text-[#B84726]">
                <Sparkles className="h-3.5 w-3.5" />
                ქართული წიგნიერების თანამედროვე სივრცე
              </span>
              <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-[#2C2420] sm:text-5xl">
                ისწავლე, წაიკითხე და შეიყვარე{' '}
                <span className="text-[#D95D39]">ქართული სიტყვა</span>
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#5A4E48] sm:text-lg">
                „სიტყვა.ge“ აერთიანებს საინტერესო მოთხრობებს, განმარტებით ლექსიკონსა
                და ინტერაქტიულ ქვიზებს, რათა კითხვა და სწავლა ყოველდღიურ სიხარულად
                იქცეს.
              </p>

              <div className="mt-8 flex flex-wrap gap-3.5">
                <Link
                  to="/stories"
                  className="inline-flex items-center gap-2 rounded-2xl bg-[#D95D39] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-all hover:bg-[#B84726] active:scale-[0.98]"
                >
                  <BookOpen className="h-4 w-4" />
                  დაიწყე კითხვა
                </Link>
                <Link
                  to="/quizzes"
                  className="inline-flex items-center gap-2 rounded-2xl border border-[#EADBC8] bg-white px-6 py-3.5 text-sm font-bold text-[#2C2420] transition-colors hover:bg-[#F7EFE5]"
                >
                  <Trophy className="h-4 w-4 text-[#F59E0B]" />
                  სცადე ქვიზები
                </Link>
              </div>
            </div>

            {/* Word of the Day Card */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-[#EADBC8] bg-white p-6 shadow-md sm:p-8">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-[#2D6A4F]/10 px-3 py-1 text-xs font-bold text-[#2D6A4F]">
                    დღის სიტყვა
                  </span>
                  <span className="text-xs font-medium text-[#6B5E57]">
                    {wordOfTheDay.partOfSpeech}
                  </span>
                </div>
                <h2 className="mt-4 text-3xl font-extrabold text-[#2C2420]">
                  {wordOfTheDay.word}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#5A4E48]">
                  {wordOfTheDay.definition}
                </p>
                <div className="mt-4 rounded-2xl bg-[#F7EFE5]/70 p-4">
                  <p className="text-xs font-bold text-[#6B5E57]">მაგალითი:</p>
                  <p className="mt-1 text-sm italic text-[#2C2420]">
                    „{wordOfTheDay.example}“
                  </p>
                </div>
                <Link
                  to="/dictionary"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#D95D39] hover:text-[#B84726]"
                >
                  გახსენი ლექსიკონი
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Platform Pillars */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-5 sm:grid-cols-3">
          <Link
            to="/stories"
            className="rounded-2xl border border-[#EADBC8] bg-white p-6 transition-all hover:-translate-y-0.5 hover:shadow-md"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFE4D1] text-[#D95D39]">
              <BookOpen className="h-5 w-5" />
            </div>
            <h3 className="mt-4 text-lg font-bold text-[#2C2420]">მრავალფეროვანი მოთხრობები</h3>
            <p className="mt-1.5 text-sm text-[#6B5E57]">
              ასაკისა და დონის მიხედვით შერჩეული ქართული ტექსტები.
            </p>
          </Link>

          <Link
            to="/dictionary"
            className="rounded-2xl border border-[#EADBC8] bg-white p-6 transition-all hover:-translate-y-0.5 hover:shadow-md"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#D1FAE5] text-[#2D6A4F]">
              <Search className="h-5 w-5" />
            </div>
            <h3 className="mt-4 text-lg font-bold text-[#2C2420]">მარტივი ლექსიკონი</h3>
            <p className="mt-1.5 text-sm text-[#6B5E57]">
              სიტყვების მკაფიო განმარტებები, სინონიმები და მაგალითები.
            </p>
          </Link>

          <Link
            to="/quizzes"
            className="rounded-2xl border border-[#EADBC8] bg-white p-6 transition-all hover:-translate-y-0.5 hover:shadow-md"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FEF3C7] text-[#D97706]">
              <Trophy className="h-5 w-5" />
            </div>
            <h3 className="mt-4 text-lg font-bold text-[#2C2420]">სახალისო ქვიზები</h3>
            <p className="mt-1.5 text-sm text-[#6B5E57]">
              შეამოწმე ცოდნა და დააგროვე ქულები ყოველდღიურად.
            </p>
          </Link>
        </div>
      </section>

      {/* Featured Stories */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <SectionHeader
          title="რჩეული მოთხრობები"
          subtitle="დაიწყე კითხვა ჩვენი პლატფორმის ყველაზე პოპულარული ტექსტებით"
          actionTo="/stories"
          actionLabel="ყველა მოთხრობა"
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredStories.map((story) => (
            <StoryCard key={story.id} story={story} />
          ))}
        </div>
      </section>
    </div>
  );
}
