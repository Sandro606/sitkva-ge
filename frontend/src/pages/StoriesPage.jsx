import { useEffect, useState } from 'react';
import { Search } from 'lucide-react';
import apiClient from '../api/client';
import SectionHeader from '../components/SectionHeader';
import StoryCard from '../components/StoryCard';

const categories = ['ყველა', 'საგანმანათლებლო', 'მოთხრობა', 'პროზა', 'მემუარები', 'რომანი'];

const accents = [
  'from-[#FDE68A] to-[#FCA5A5]',
  'from-[#FED7AA] to-[#FDBA74]',
  'from-[#A7F3D0] to-[#6EE7B7]',
  'from-[#BAE6FD] to-[#7DD3FC]',
];

export default function StoriesPage() {
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ყველა');

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(true);
      setError('');

      const params = new URLSearchParams({ page: '1', limit: '20' });
      if (query.trim()) {
        params.set('search', query.trim());
      }
      if (selectedCategory !== 'ყველა') {
        params.set('topic', selectedCategory);
      }

      apiClient
        .get(`/stories?${params.toString()}`)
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
          setStories(mapped);
        })
        .catch((err) => {
          setError(err.response?.data?.message || 'მოთხრობების ჩატვირთვა ვერ მოხერხდა.');
        })
        .finally(() => {
          setLoading(false);
        });
    }, 250);

    return () => clearTimeout(timer);
  }, [query, selectedCategory]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <SectionHeader
        title="მოთხრობები და ლიტერატურული კატალოგი"
        subtitle="აირჩიე სასურველი ჟანრი ან მოძებნე ქართული ნაწარმოებები სათაურით, ავტორითა და საკვანძო სიტყვებით"
      />

      <div className="mb-8 flex flex-col gap-4 rounded-2xl border border-[#EADBC8] bg-white p-4 sm:p-5">
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B5E57]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="მოძებნე სათაურით, ავტორით ან საკვანძო სიტყვით..."
            className="w-full rounded-xl border border-[#EADBC8] bg-[#FFFBF5] py-2.5 pl-10 pr-4 text-sm text-[#2C2420] placeholder-[#8C7E76] focus:border-[#D95D39] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-xl px-3.5 py-1.5 text-xs font-bold transition-colors ${
                selectedCategory === cat
                  ? 'bg-[#D95D39] text-white'
                  : 'bg-[#F7EFE5] text-[#5A4E48] hover:bg-[#EADBC8]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="rounded-2xl border border-[#EADBC8] bg-white p-12 text-center">
          <p className="text-sm font-semibold text-[#6B5E57]">მოთხრობები იტვირთება...</p>
        </div>
      ) : error ? (
        <div className="rounded-2xl border border-[#FCA5A5] bg-[#FEE2E2]/70 p-6 text-center">
          <p className="text-sm font-bold text-[#991B1B]">{error}</p>
        </div>
      ) : stories.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {stories.map((story) => (
            <StoryCard key={story.id} story={story} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-[#EADBC8] bg-white p-12 text-center">
          <p className="text-base font-bold text-[#2C2420]">მოთხრობა ვერ მოიძებნა</p>
          <p className="mt-1 text-sm text-[#6B5E57]">
            სცადე სხვა საძიებო სიტყვა ან აირჩიე „ყველა“ კატეგორია.
          </p>
        </div>
      )}
    </div>
  );
}
