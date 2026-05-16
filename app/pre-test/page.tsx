"use client"; // ضروري جداً لأن الصفحة فيها تفاعل وضغط أزرار
import { useState } from 'react';
import Link from 'next/link';

export default function PreTest() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  // أسئلة الاختبار القبلي
  const questions = [
    {
      question: "ماذا يمثل حرف A في نموذج ADDIE؟",
      options: ["التطبيق (Application)", "التحليل (Analysis)", "التقويم (Assessment)"],
      answer: "التحليل (Analysis)"
    },
    {
      question: "أي مرحلة تأتي مباشرة بعد التصميم (Design)؟",
      options: ["التطوير (Development)", "التنفيذ (Implementation)", "التقويم (Evaluation)"],
      answer: "التطوير (Development)"
    }
  ];

  const handleAnswer = (selectedOption: string) => {
    if (selectedOption === questions[currentQuestion].answer) {
      setScore(score + 1);
    }

    const nextQuestion = currentQuestion + 1;
    if (nextQuestion < questions.length) {
      setCurrentQuestion(nextQuestion);
    } else {
      setShowResult(true);
    }
  };

  return (
    <div className="min-h-screen bg-[#020617] text-white p-6 flex items-center justify-center text-right" dir="rtl">
      <div className="max-w-2xl w-full bg-slate-900 border border-white/10 rounded-[50px] p-12 shadow-2xl relative overflow-hidden">
        
        {/* خلفية جمالية خفيفة */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 blur-3xl rounded-full"></div>

        {!showResult ? (
          <div>
            <div className="mb-10">
              <span className="text-amber-500 font-bold tracking-widest text-sm uppercase">الاختبار القبلي</span>
              <h2 className="text-3xl font-black mt-2 leading-tight">
                {questions[currentQuestion].question}
              </h2>
            </div>

            <div className="grid gap-4">
              {questions[currentQuestion].options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswer(option)}
                  className="w-full p-6 bg-white/5 border border-white/10 rounded-2xl hover:bg-amber-500 hover:text-black hover:font-bold transition-all text-right text-xl shadow-lg"
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="text-center py-10">
            <div className="text-8xl mb-8">🎯</div>
            <h2 className="text-4xl font-black text-white mb-4 italic">تم الانتهاء!</h2>
            <p className="text-2xl text-slate-400 mb-10">
              درجتك هي: <span className="text-amber-500 font-bold">{score} من {questions.length}</span>
            </p>
            
            <div className="flex flex-col gap-4">
              <Link href="/analysis" className="bg-amber-600 hover:bg-amber-500 text-slate-950 px-10 py-5 rounded-full text-xl font-black transition-all shadow-xl">
                الانتقال لمرحلة التحليل ←
              </Link>
              <button onClick={() => window.location.reload()} className="text-slate-500 hover:text-white transition-all underline">
                إعادة الاختبار
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}