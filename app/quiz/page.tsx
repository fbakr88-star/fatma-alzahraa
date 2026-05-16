"use client"; // ضروري جداً لأن الصفحة فيها تفاعل وأزرار
import { useState } from 'react';
import Link from 'next/link';

export default function FinalQuiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  // قائمة الأسئلة
  const questions = [
    {
      question: "ما هي المرحلة التي يتم فيها تحديد الفجوة التعليمية واحتياجات المتعلمين؟",
      options: ["التصميم", "التحليل", "التنفيذ", "التقويم"],
      answer: "الالتحليل" // لاحظي أن الإجابة يجب أن تطابق النص في الخيارات
    },
    {
      question: "رسم السيناريو (Storyboard) وتحديد واجهة المستخدم يتم في مرحلة:",
      options: ["التطوير", "التحليل", "التصميم", "التقويم"],
      answer: "التصميم"
    },
    {
      question: "إنتاج الفيديوهات التعليمية وبرمجة التفاعلات هي صلب مرحلة:",
      options: ["التطوير", "التنفيذ", "التحليل", "التصميم"],
      answer: "التطوير"
    },
    {
      question: "المرحلة التي يقابل فيها المنتج المتعلم الفعلي ويبدأ التدريب هي:",
      options: ["التصميم", "التحليل", "التقويم", "التنفيذ"],
      answer: "التنفيذ"
    },
    {
      question: "قياس مدى نجاح المشروع وتحقيق الأهداف هو مهمة مرحلة:",
      options: ["التقويم", "التصميم", "التطوير", "التنفيذ"],
      answer: "التقويم"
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
    <div className="min-h-screen bg-[#020617] text-white p-6 md:p-16 text-right" dir="rtl">
      <div className="max-w-3xl mx-auto">
        
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-black text-amber-500 mb-4">الاختبار النهائي للمشروع</h1>
          <div className="h-2 w-32 bg-amber-500 mx-auto rounded-full"></div>
        </header>

        {!showResult ? (
          <div className="bg-white/5 border border-white/10 p-8 rounded-[40px] shadow-2xl">
            <div className="mb-8">
              <span className="text-amber-400 font-bold text-xl">السؤال {currentQuestion + 1} من {questions.length}</span>
              <h2 className="text-2xl md:text-3xl font-bold mt-4 leading-relaxed">
                {questions[currentQuestion].question}
              </h2>
            </div>

            <div className="grid gap-4">
              {questions[currentQuestion].options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswer(option)}
                  className="w-full text-right p-5 rounded-2xl bg-slate-900 border border-white/5 hover:border-amber-500 hover:bg-amber-500/10 transition-all text-xl font-medium"
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="bg-white/5 border border-green-500 p-12 rounded-[50px] text-center shadow-[0_0_50px_rgba(34,197,94,0.2)]">
            <div className="text-8xl mb-6">🎉</div>
            <h2 className="text-4xl font-black mb-4">مبروك يا فاطمة!</h2>
            <p className="text-2xl text-slate-300 mb-8 italic">لقد أتممتِ اختبار نموذج ADDIE بنجاح.</p>
            
            <div className="text-6xl font-black text-green-500 mb-10">
              {score} / {questions.length}
            </div>

            <Link href="/" className="bg-white text-black px-12 py-5 rounded-full text-xl font-bold hover:bg-amber-500 hover:text-white transition-all inline-block">
              العودة للرئيسية 🏠
            </Link>
          </div>
        )}

      </div>
    </div>
  );
}