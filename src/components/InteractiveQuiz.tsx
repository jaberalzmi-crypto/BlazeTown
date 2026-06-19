import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, Star, Award, CheckCircle2, AlertCircle, RefreshCw, Trophy, Copy, Check } from 'lucide-react';
import { quizQuestions } from '../data';

export default function InteractiveQuiz() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [copiedScore, setCopiedScore] = useState(false);

  const currentQuestion = quizQuestions[currentIdx];

  const handleOptionSelect = (optIdx: number) => {
    if (isSubmitted) return;
    setSelectedOption(optIdx);
  };

  const handleNextSubmit = () => {
    if (selectedOption === null) return;

    if (!isSubmitted) {
      // Check answer
      if (selectedOption === currentQuestion.correctAnswer) {
        setScore(prev => prev + 1);
      }
      setIsSubmitted(true);
    } else {
      // Go to next question or finish
      if (currentIdx + 1 < quizQuestions.length) {
        setCurrentIdx(prev => prev + 1);
        setSelectedOption(null);
        setIsSubmitted(false);
      } else {
        setQuizFinished(true);
      }
    }
  };

  const handleReset = () => {
    setCurrentIdx(0);
    setSelectedOption(null);
    setIsSubmitted(false);
    setScore(0);
    setQuizFinished(false);
    setCopiedScore(false);
  };

  const getRankAndTitle = () => {
    if (score === quizQuestions.length) {
      return {
        title: "رول بلاير محترف ونخبة (كامل الدقة!)",
        badge: "خبير رول بلاي معتمد",
        colorClass: "text-emerald-400 bg-emerald-950/80 border-emerald-500/30",
        desc: "أنت تفهم جميع القوانين من حركة الانبطاح، التحلل الطبي، وآليات اللودر للتأكد من نزاهة اللعب. بوابتك مفتوحة للانضمام مباشرة وتجربة توب سيناريوز!"
      };
    } else if (score >= 3) {
      return {
        title: "مواطن واعد بوعي جيد",
        badge: "مواطن واعي",
        colorClass: "text-amber-400 bg-amber-950/80 border-amber-500/30",
        desc: "أداء ممتاز! لديك معرفة قوية جداً بمعظم القوانين الأساسية في بليز تاون. يرجى مراجعة القوانين البسيطة لتجنب الملاحظات والمخالفات."
      };
    } else {
      return {
        title: "زائر في مرحلة التعلم",
        badge: "مواطن مستجد",
        colorClass: "text-red-400 bg-red-950/80 border-red-500/30",
        desc: "تحتاج إلى مراجعة صفحة القوانين والضوابط بشكل أدق. الرول بلاي يتطلب محاكاة حقيقية، أعد الاختبار مرة أخرى للتأكد من فهمك."
      };
    }
  };

  const copyResultToClipboard = () => {
    const rank = getRankAndTitle();
    const textToCopy = `📋 نتيجة اختبار قوانين Blaze Town (BTRP):
النتيجة: ${score} من أصل ${quizQuestions.length}
اللقب المميز: ${rank.title}
تم التحقق والمحاكاة عبر الموقع الرسمي لـ Blaze Town 🏆.`;
    navigator.clipboard.writeText(textToCopy);
    setCopiedScore(true);
    setTimeout(() => setCopiedScore(false), 2000);
  };

  return (
    <div className="w-full max-w-3xl mx-auto">
      {/* Intro section */}
      <div className="text-center mb-8">
        <h2 className="font-display text-3xl font-black bg-gradient-to-r from-amber-500 to-red-500 bg-clip-text text-transparent">
          اختبر معلوماتك لـ Blaze Town
        </h2>
        <p className="mt-2 text-zinc-400 text-sm max-w-md mx-auto">
          تأكد من معرفتك الكاملة لقوانين سيرفر BTRP لتوفير أفضل مستوى لتقمص الأدوار. هل تستطيع تحصيل العلامة الكاملة؟
        </p>
      </div>

      <div className="bg-zinc-950 rounded-3xl border border-zinc-850 p-6 md:p-8 shadow-2xl relative overflow-hidden">
        {/* Decorative background ember glow */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-2xl" />

        <AnimatePresence mode="wait">
          {!quizFinished ? (
            <motion.div
              key="quiz-body"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {/* Top Questions Stats Header */}
              <div className="flex justify-between items-center mb-6 text-xs font-mono pb-4 border-b border-zinc-900">
                <span className="text-zinc-500">
                  سيرفر بليز تاون رول بلاي
                </span>
                <span className="text-amber-500 font-bold bg-amber-950/80 border border-amber-900/40 px-3 py-1 rounded-lg">
                  السؤال {currentQuestion.id} من {quizQuestions.length}
                </span>
                <span className="text-emerald-400 font-bold">
                  النقاط الحالية: {score}
                </span>
              </div>

              {/* Progress bar */}
              <div className="w-full bg-zinc-900 h-1.5 rounded-full overflow-hidden mb-8">
                <div 
                  className="bg-gradient-to-r from-red-500 to-amber-500 h-full transition-all duration-300"
                  style={{ width: `${(currentQuestion.id / quizQuestions.length) * 100}%` }}
                />
              </div>

              {/* Question */}
              <h3 className="text-lg md:text-xl font-extrabold text-white leading-relaxed mb-6">
                {currentQuestion.question}
              </h3>

              {/* Options */}
              <div className="space-y-3 mb-8">
                {currentQuestion.options.map((option, idx) => {
                  const isSelected = selectedOption === idx;
                  const isCorrect = idx === currentQuestion.correctAnswer;
                  
                  // Color indicators for submitted state
                  let btnBg = "bg-zinc-900 hover:bg-zinc-800/80 border-zinc-800";
                  if (isSelected && !isSubmitted) {
                    btnBg = "bg-amber-950/40 border-amber-500/80 text-white";
                  } else if (isSubmitted) {
                    if (isCorrect) {
                      btnBg = "bg-emerald-950/70 border-emerald-500 text-emerald-300 font-bold";
                    } else if (isSelected && !isCorrect) {
                      btnBg = "bg-red-950/70 border-red-500 text-red-300";
                    } else {
                      btnBg = "bg-zinc-900/40 border-zinc-900 text-zinc-500";
                    }
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => handleOptionSelect(idx)}
                      disabled={isSubmitted}
                      className={`w-full text-right p-4 rounded-xl border-2 text-sm md:text-base transition-all flex items-center justify-between font-sans ${btnBg}`}
                    >
                      <span className="flex-1">{option}</span>
                      <span className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${
                        isSelected ? 'border-amber-500 bg-amber-500 text-zinc-950 font-bold' : 'border-zinc-700'
                      }`}>
                        {idx + 1}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Explanation (Visualized after submission) */}
              <AnimatePresence>
                {isSubmitted && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="p-4 rounded-xl bg-zinc-900/90 border border-zinc-800 mb-6 flex gap-3 text-xs md:text-sm text-zinc-300 leading-relaxed font-medium"
                  >
                    {selectedOption === currentQuestion.correctAnswer ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                    ) : (
                      <AlertCircle className="w-5 h-5 text-red-500 shrink-0" />
                    )}
                    <div>
                      <span className="font-bold text-white block mb-0.5">
                        {selectedOption === currentQuestion.correctAnswer ? 'إجابة صحيحة!' : 'إجابة خاطئة'}
                      </span>
                      {currentQuestion.explanation}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Action Button */}
              <button
                onClick={handleNextSubmit}
                disabled={selectedOption === null}
                className={`w-full h-12 rounded-xl text-sm font-extrabold flex items-center justify-center gap-2 transition-all duration-300 ${
                  selectedOption === null
                    ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed'
                    : 'bg-gradient-to-l from-red-600 to-amber-500 text-white cursor-pointer active:scale-[0.98]'
                }`}
              >
                <span>{isSubmitted ? (currentIdx + 1 < quizQuestions.length ? 'السؤال التالي' : 'عرض النتيجة') : 'تأكيد الإجابة'}</span>
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="quiz-finished"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-6"
            >
              <div className="flex justify-center mb-5">
                <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
                  <Trophy className="w-9 h-9" />
                </div>
              </div>

              <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold font-mono border ${getRankAndTitle().colorClass} mb-4`}>
                <Award className="w-4 h-4" />
                {getRankAndTitle().badge}
              </span>

              <h3 className="text-2xl font-black text-white mb-2">
                لقد أكملت اختبار قوانين بليز تاون!
              </h3>
              
              <div className="text-5xl font-mono text-glow-fire font-black text-amber-500 my-4">
                {score} / {quizQuestions.length}
              </div>

              <h4 className="text-lg font-bold text-zinc-300 max-w-lg mx-auto mb-3">
                اللقب الحاصل عليه: {getRankAndTitle().title}
              </h4>

              <p className="text-zinc-400 text-sm max-w-md mx-auto leading-relaxed mb-8">
                {getRankAndTitle().desc}
              </p>

              {/* Final Actions */}
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <button
                  onClick={copyResultToClipboard}
                  className="px-6 h-12 bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-850 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all"
                >
                  {copiedScore ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-400" />
                      <span>تم نسخ النتيجة بنجاح!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-zinc-400" />
                      <span>نسخ النتيجة للديسكورد</span>
                    </>
                  )}
                </button>

                <button
                  onClick={handleReset}
                  className="px-6 h-12 bg-gradient-to-r from-red-600 to-amber-500 hover:from-red-500 hover:to-amber-400 text-white rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all shadow-md glow-fire"
                >
                  <RefreshCw className="w-4 h-4" />
                  <span>إعادة الاختبار</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
