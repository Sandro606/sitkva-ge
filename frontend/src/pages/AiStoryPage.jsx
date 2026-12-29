import { useState } from 'react';
import { Sparkles, BookOpen, CheckCircle2, XCircle } from 'lucide-react';
import apiClient from '../api/client';
import SectionHeader from '../components/SectionHeader';

export default function AiStoryPage() {
  const [topic, setTopic] = useState('');
  const [character, setCharacter] = useState('');
  const [difficulty, setDifficulty] = useState('დამწყები');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);
  const [answers, setAnswers] = useState({});

  const handleGenerate = async (e) => {
    e.preventDefault();
    setError('');
    setResult(null);
    setAnswers({});
    setLoading(true);
    try {
      const res = await apiClient.post('/ai/generate-story', {
        topic,
        character,
        difficulty,
      });
      setResult(res.data.data);
    } catch (err) {
      setError(
        err.response?.data?.message || 'მოთხრობის გენერირება ვერ მოხერხდა.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <SectionHeader
        title="AI მოთხრობის გენერატორი"
        subtitle="შექმენი უნიკალური ქართული მოთხრობა, ლექსიკონი და კითხვები ხელოვნური ინტელექტის დახმარებით"
      />

      <form
        onSubmit={handleGenerate}
        className="rounded-3xl border border-[#EADBC8] bg-white p-6 shadow-sm sm:p-8"
      >
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#2C2420]">თემა</label>
            <input
              type="text"
              required
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="მაგ: მთის წყარო"
              className="w-full rounded-xl border border-[#EADBC8] bg-[#FFFBF5] px-3.5 py-2.5 text-sm focus:border-[#D95D39] focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#2C2420]">პერსონაჟი</label>
            <input
              type="text"
              required
              value={character}
              onChange={(e) => setCharacter(e.target.value)}
              placeholder="მაგ: პატარა გიორგი"
              className="w-full rounded-xl border border-[#EADBC8] bg-[#FFFBF5] px-3.5 py-2.5 text-sm focus:border-[#D95D39] focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#2C2420]">სირთულე</label>
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
              className="w-full rounded-xl border border-[#EADBC8] bg-[#FFFBF5] px-3.5 py-2.5 text-sm focus:border-[#D95D39] focus:outline-none"
            >
              <option value="დამწყები">დამწყები</option>
              <option value="საშუალო">საშუალო</option>
              <option value="რთული">რთული</option>
            </select>
          </div>
        </div>

        {error && (
          <div className="mt-4 rounded-xl border border-[#FCA5A5] bg-[#FEE2E2]/70 p-3 text-xs font-semibold text-[#991B1B]">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#D95D39] px-6 py-3 text-sm font-bold text-white shadow-sm hover:bg-[#B84726] disabled:opacity-60"
        >
          <Sparkles className="h-4 w-4" />
          {loading ? 'მოთხრობა იქმნება...' : 'მოთხრობის შექმნა'}
        </button>
      </form>

      {result && (
        <div className="mt-8 space-y-8">
          {/* Generated Story */}
          <article className="rounded-3xl border border-[#EADBC8] bg-white p-6 shadow-sm sm:p-8">
            <div className="flex items-center gap-2 text-xs font-bold text-[#D95D39]">
              <BookOpen className="h-4 w-4" />
              <span>{result.source || 'გენერირებული მოთხრობა'}</span>
            </div>
            <h2 className="mt-2 text-2xl font-extrabold text-[#2C2420]">{result.title}</h2>
            <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-[#2C2420] sm:text-base">
              {result.content}
            </p>
          </article>

          {/* Vocabulary */}
          {result.vocabulary?.length > 0 && (
            <section className="rounded-3xl border border-[#EADBC8] bg-white p-6 shadow-sm sm:p-8">
              <h3 className="text-xl font-extrabold text-[#2C2420]">ახალი სიტყვები</h3>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {result.vocabulary.map((v, idx) => (
                  <div key={idx} className="rounded-2xl border border-[#F7EFE5] bg-[#FFFBF5] p-4">
                    <p className="text-base font-extrabold text-[#D95D39]">{v.word}</p>
                    <p className="mt-1 text-sm text-[#2C2420]">{v.definition}</p>
                    {v.synonyms?.length > 0 && (
                      <p className="mt-2 text-xs text-[#6B5E57]">
                        სინონიმები: {v.synonyms.join(', ')}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Comprehension Questions */}
          {result.questions?.length > 0 && (
            <section className="rounded-3xl border border-[#EADBC8] bg-white p-6 shadow-sm sm:p-8">
              <h3 className="text-xl font-extrabold text-[#2C2420]">წაკითხულის გააზრება</h3>
              <div className="mt-4 space-y-6">
                {result.questions.map((q, qIdx) => (
                  <div key={qIdx} className="rounded-2xl border border-[#F7EFE5] bg-[#FFFBF5] p-5">
                    <p className="text-sm font-bold text-[#2C2420]">
                      {qIdx + 1}. {q.questionText}
                    </p>
                    <div className="mt-3 grid gap-2 sm:grid-cols-2">
                      {q.options.map((opt, oIdx) => {
                        const chosen = answers[qIdx];
                        const isChosen = chosen === oIdx;
                        const isCorrect = oIdx === q.correctAnswer;
                        let cls = 'border-[#EADBC8] bg-white text-[#2C2420]';
                        if (chosen !== undefined) {
                          if (isCorrect) cls = 'border-[#2D6A4F] bg-[#D1FAE5]/60 text-[#1B4332]';
                          else if (isChosen) cls = 'border-[#DC2626] bg-[#FEE2E2]/70 text-[#991B1B]';
                        }
                        return (
                          <button
                            key={oIdx}
                            type="button"
                            onClick={() => setAnswers((prev) => ({ ...prev, [qIdx]: oIdx }))}
                            className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold ${cls}`}
                          >
                            <span>{opt}</span>
                            {chosen !== undefined && isCorrect && (
                              <CheckCircle2 className="h-4 w-4 text-[#2D6A4F]" />
                            )}
                            {chosen !== undefined && isChosen && !isCorrect && (
                              <XCircle className="h-4 w-4 text-[#DC2626]" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
