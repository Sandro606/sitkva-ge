import { useEffect, useState } from 'react';
import { HelpCircle, Play, CheckCircle2, XCircle, RotateCcw, Trophy } from 'lucide-react';
import apiClient from '../api/client';
import SectionHeader from '../components/SectionHeader';

export default function QuizzesPage() {
  const [quizzes, setQuizzes] = useState([]);
  const [activeQuiz, setActiveQuiz] = useState(null);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [submission, setSubmission] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    setError('');
    apiClient
      .get('/quizzes?page=1&limit=20')
      .then((res) => {
        const list = res.data.data || [];
        setQuizzes(list);
        if (list.length > 0) {
          setActiveQuiz(list[0]);
        }
      })
      .catch((err) => {
        setError(err.response?.data?.message || 'ქვიზების ჩატვირთვა ვერ მოხერხდა.');
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const handleSelectQuiz = (quiz) => {
    setActiveQuiz(quiz);
    setSelectedAnswers({});
    setSubmission(null);
  };

  const handleSelectOption = (qIdx, oIdx) => {
    if (submission) return;
    setSelectedAnswers((prev) => ({ ...prev, [qIdx]: oIdx }));
  };

  const handleSubmit = async () => {
    if (!activeQuiz) return;
    setSubmitting(true);
    setError('');
    try {
      const answersArray = activeQuiz.questions.map((_, idx) =>
        selectedAnswers[idx] !== undefined ? selectedAnswers[idx] : null
      );
      const res = await apiClient.post(`/quizzes/${activeQuiz._id}/submit`, {
        answers: answersArray,
      });
      setSubmission(res.data.data);
    } catch (err) {
      setError(err.response?.data?.message || 'ქვიზის შემოწმება ვერ მოხერხდა.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleRestart = () => {
    setSelectedAnswers({});
    setSubmission(null);
  };

  const answeredCount = Object.keys(selectedAnswers).length;
  const totalQuestions = activeQuiz?.questions?.length || 0;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <SectionHeader
        title="ინტერაქტიული ქვიზები"
        subtitle="შეამოწმე შენი ცოდნა ქართულ ენაში, ლექსიკასა და ლიტერატურაში"
      />

      {loading ? (
        <div className="rounded-2xl border border-[#EADBC8] bg-white p-12 text-center">
          <p className="text-sm font-semibold text-[#6B5E57]">ქვიზები იტვირთება...</p>
        </div>
      ) : error && quizzes.length === 0 ? (
        <div className="rounded-2xl border border-[#FCA5A5] bg-[#FEE2E2]/70 p-6 text-center">
          <p className="text-sm font-bold text-[#991B1B]">{error}</p>
        </div>
      ) : quizzes.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#EADBC8] bg-white p-12 text-center">
          <p className="text-base font-bold text-[#2C2420]">ქვიზები ჯერ არ არის დამატებული</p>
        </div>
      ) : (
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Quiz List */}
          <div className="space-y-4 lg:col-span-5">
            {quizzes.map((quiz) => {
              const isSelected = activeQuiz?._id === quiz._id;
              return (
                <div
                  key={quiz._id}
                  onClick={() => handleSelectQuiz(quiz)}
                  className={`cursor-pointer rounded-2xl border p-5 transition-all ${
                    isSelected
                      ? 'border-[#D95D39] bg-white shadow-md'
                      : 'border-[#EADBC8] bg-white/80 hover:border-[#D95D39]/50 hover:bg-white'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-[#2D6A4F]/10 px-3 py-1 text-xs font-bold text-[#2D6A4F]">
                      {quiz.difficulty}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#6B5E57]">
                      <HelpCircle className="h-3.5 w-3.5 text-[#D95D39]" />
                      {quiz.questions?.length || 0} კითხვა
                    </span>
                  </div>

                  <h3 className="mt-3 text-lg font-bold text-[#2C2420]">{quiz.title}</h3>
                  <p className="mt-1.5 text-sm text-[#5A4E48]">{quiz.description}</p>

                  <div className="mt-4 flex items-center justify-end border-t border-[#F7EFE5] pt-3.5 text-xs font-bold text-[#D95D39]">
                    <span className="inline-flex items-center gap-1">
                      <Play className="h-3.5 w-3.5" />
                      {isSelected ? 'არჩეულია' : 'დაწყება'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Active Quiz Panel */}
          {activeQuiz && (
            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-[#EADBC8] bg-white p-6 shadow-md sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F7EFE5] pb-4">
                  <div>
                    <span className="text-xs font-bold text-[#D95D39]">
                      {activeQuiz.difficulty} • {totalQuestions} კითხვა
                    </span>
                    <h2 className="mt-1 text-xl font-extrabold text-[#2C2420]">
                      {activeQuiz.title}
                    </h2>
                  </div>

                  {submission && (
                    <div className="flex items-center gap-2 rounded-2xl bg-[#D1FAE5] px-4 py-2 text-[#1B4332]">
                      <Trophy className="h-5 w-5 text-[#2D6A4F]" />
                      <span className="text-sm font-extrabold">
                        შედეგი: {submission.score} / {submission.total}
                      </span>
                    </div>
                  )}
                </div>

                <div className="mt-6 space-y-6">
                  {activeQuiz.questions.map((q, qIdx) => {
                    const resultItem = submission?.results?.[qIdx];
                    const chosen = selectedAnswers[qIdx];

                    return (
                      <div
                        key={qIdx}
                        className="rounded-2xl border border-[#F7EFE5] bg-[#FFFBF5] p-5"
                      >
                        <p className="text-sm font-bold text-[#2C2420] sm:text-base">
                          {qIdx + 1}. {q.questionText}
                        </p>

                        <div className="mt-3.5 grid gap-2.5 sm:grid-cols-2">
                          {q.options.map((option, oIdx) => {
                            const isChosen = chosen === oIdx;
                            const isCorrect = resultItem?.correctAnswer === oIdx;

                            let cls =
                              'border-[#EADBC8] bg-white text-[#2C2420] hover:border-[#D95D39]';

                            if (submission) {
                              if (isCorrect) {
                                cls = 'border-[#2D6A4F] bg-[#D1FAE5]/70 text-[#1B4332]';
                              } else if (isChosen && !isCorrect) {
                                cls = 'border-[#DC2626] bg-[#FEE2E2]/70 text-[#991B1B]';
                              } else {
                                cls = 'border-[#EADBC8] bg-white/60 text-[#6B5E57]';
                              }
                            } else if (isChosen) {
                              cls = 'border-[#D95D39] bg-[#FFE4D1]/60 text-[#2C2420]';
                            }

                            return (
                              <button
                                key={oIdx}
                                type="button"
                                disabled={Boolean(submission)}
                                onClick={() => handleSelectOption(qIdx, oIdx)}
                                className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition-colors sm:text-sm ${cls}`}
                              >
                                <span>{option}</span>
                                {submission && isCorrect && (
                                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#2D6A4F]" />
                                )}
                                {submission && isChosen && !isCorrect && (
                                  <XCircle className="h-4 w-4 shrink-0 text-[#DC2626]" />
                                )}
                              </button>
                            );
                          })}
                        </div>

                        {submission && resultItem?.explanation && (
                          <p className="mt-3 rounded-xl bg-[#F7EFE5] px-3.5 py-2.5 text-xs font-medium text-[#2C2420]">
                            <span className="font-bold">განმარტება:</span>{' '}
                            {resultItem.explanation}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#F7EFE5] pt-5">
                  {!submission ? (
                    <>
                      <span className="text-xs font-semibold text-[#6B5E57]">
                        არჩეულია {answeredCount} / {totalQuestions} კითხვა
                      </span>
                      <button
                        type="button"
                        disabled={submitting || answeredCount < totalQuestions}
                        onClick={handleSubmit}
                        className="rounded-xl bg-[#D95D39] px-6 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#B84726] disabled:opacity-50"
                      >
                        {submitting ? 'მოწმდება...' : 'შედეგის ნახვა'}
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={handleRestart}
                      className="inline-flex items-center gap-2 rounded-xl border border-[#EADBC8] bg-[#FFFBF5] px-5 py-2.5 text-sm font-bold text-[#2C2420] hover:bg-[#F7EFE5]"
                    >
                      <RotateCcw className="h-4 w-4" />
                      თავიდან დაწყება
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
