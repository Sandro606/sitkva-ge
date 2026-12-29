import { useEffect, useState } from 'react';
import { Search, Plus, Trash2 } from 'lucide-react';
import apiClient from '../api/client';
import SectionHeader from '../components/SectionHeader';

const categories = [
  'ყველა',
  'ბუნება',
  'ლიტერატურა',
  'ემოციები',
  'საზოგადოება',
  'განათლება',
  'ყოველდღიური ცხოვრება',
];

export default function DictionaryPage() {
  const [words, setWords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ყველა');

  const [newWord, setNewWord] = useState('');
  const [newDef, setNewDef] = useState('');
  const [newExample, setNewExample] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(true);
      setError('');

      const params = new URLSearchParams({ page: '1', limit: '150' });
      if (query.trim()) params.set('search', query.trim());
      if (selectedCategory !== 'ყველა') params.set('category', selectedCategory);

      apiClient
        .get(`/vocabulary?${params.toString()}`)
        .then((res) => {
          setWords(res.data.data || []);
        })
        .catch((err) => {
          setError(err.response?.data?.message || 'ლექსიკონის ჩატვირთვა ვერ მოხერხდა.');
        })
        .finally(() => {
          setLoading(false);
        });
    }, 250);

    return () => clearTimeout(timer);
  }, [query, selectedCategory]);

  const handleAddWord = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setSaving(true);
    try {
      const res = await apiClient.post('/vocabulary', {
        word: newWord,
        definition: newDef,
        exampleSentence: newExample,
      });
      setWords((prev) => [res.data.data, ...prev]);
      setNewWord('');
      setNewDef('');
      setNewExample('');
      setSuccess('სიტყვა წარმატებით დაემატა ლექსიკონში.');
    } catch (err) {
      setError(err.response?.data?.message || 'სიტყვის დამატება ვერ მოხერხდა.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await apiClient.delete(`/vocabulary/${id}`);
      setWords((prev) => prev.filter((w) => w._id !== id));
    } catch (err) {
      setError(err.response?.data?.message || 'წაშლა ვერ მოხერხდა.');
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <SectionHeader
        title="ქართული ლექსიკონი"
        subtitle={`აღმოაჩინე სიტყვების მნიშვნელობა, სინონიმები და მაგალითები (${words.length} სიტყვა)`}
      />

      {/* Add Word Form */}
      <form
        onSubmit={handleAddWord}
        className="mb-8 rounded-2xl border border-[#EADBC8] bg-white p-5 shadow-sm"
      >
        <h3 className="text-base font-bold text-[#2C2420]">ახალი სიტყვის დამატება</h3>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          <input
            type="text"
            required
            value={newWord}
            onChange={(e) => setNewWord(e.target.value)}
            placeholder="სიტყვა"
            className="rounded-xl border border-[#EADBC8] bg-[#FFFBF5] px-3.5 py-2.5 text-sm focus:border-[#D95D39] focus:outline-none"
          />
          <input
            type="text"
            required
            value={newDef}
            onChange={(e) => setNewDef(e.target.value)}
            placeholder="განმარტება"
            className="rounded-xl border border-[#EADBC8] bg-[#FFFBF5] px-3.5 py-2.5 text-sm focus:border-[#D95D39] focus:outline-none"
          />
          <input
            type="text"
            value={newExample}
            onChange={(e) => setNewExample(e.target.value)}
            placeholder="მაგალითი (არასავალდებულო)"
            className="rounded-xl border border-[#EADBC8] bg-[#FFFBF5] px-3.5 py-2.5 text-sm focus:border-[#D95D39] focus:outline-none"
          />
        </div>
        <div className="mt-3 flex items-center justify-between gap-3">
          <div>
            {success && <p className="text-xs font-bold text-[#2D6A4F]">{success}</p>}
            {error && <p className="text-xs font-bold text-[#991B1B]">{error}</p>}
          </div>
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#D95D39] px-4 py-2 text-xs font-bold text-white hover:bg-[#B84726] disabled:opacity-60"
          >
            <Plus className="h-4 w-4" />
            {saving ? 'ინახება...' : 'დამატება'}
          </button>
        </div>
      </form>

      {/* Search & Category Filters */}
      <div className="mb-6 space-y-3 rounded-2xl border border-[#EADBC8] bg-white p-4">
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B5E57]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="მოძებნე სიტყვით, განმარტებით ან კატეგორიით..."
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
          <p className="text-sm font-semibold text-[#6B5E57]">ლექსიკონი იტვირთება...</p>
        </div>
      ) : words.length > 0 ? (
        <div className="grid gap-5 md:grid-cols-2">
          {words.map((item) => (
            <article
              key={item._id}
              className="rounded-2xl border border-[#EADBC8] bg-white p-6 shadow-sm"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-2xl font-extrabold text-[#2C2420]">{item.word}</h3>
                  {item.category && (
                    <span className="mt-1 inline-block rounded-full bg-[#F7EFE5] px-3 py-0.5 text-xs font-semibold text-[#D95D39]">
                      {item.category}
                    </span>
                  )}
                </div>
                {!item.isCatalog && (
                  <button
                    type="button"
                    onClick={() => handleDelete(item._id)}
                    title="წაშლა"
                    className="rounded-xl bg-[#FEE2E2]/60 p-2 text-[#991B1B] hover:bg-[#FEE2E2]"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#2C2420]">
                {item.definition}
              </p>
              {item.exampleSentence && (
                <div className="mt-4 rounded-xl border border-[#F7EFE5] bg-[#FFFBF5] p-3.5">
                  <p className="text-xs font-bold text-[#6B5E57]">მაგალითი:</p>
                  <p className="mt-1 text-sm italic text-[#5A4E48]">
                    „{item.exampleSentence}“
                  </p>
                </div>
              )}
              {item.synonyms?.length > 0 && (
                <p className="mt-3 text-xs text-[#6B5E57]">
                  <span className="font-bold text-[#2C2420]">სინონიმები:</span>{' '}
                  {item.synonyms.join(', ')}
                </p>
              )}
            </article>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-[#EADBC8] bg-white p-12 text-center">
          <p className="text-base font-bold text-[#2C2420]">სიტყვა ვერ მოიძებნა</p>
          <p className="mt-1 text-sm text-[#6B5E57]">
            სცადე სხვა საძიებო სიტყვა ან აირჩიე „ყველა“ კატეგორია.
          </p>
        </div>
      )}
    </div>
  );
}
