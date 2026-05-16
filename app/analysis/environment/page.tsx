import Link from 'next/link';

export default function EnvironmentAnalysis() {
  return (
    <div className="min-h-screen bg-[#020617] text-white p-12 text-right" dir="rtl">
      <Link href="/analysis" className="text-amber-500 mb-8 inline-block">← رجوع</Link>
      <h1 className="text-4xl font-black mb-8">تحليل بيئة التعلم</h1>
      <div className="grid md:grid-cols-2 gap-10">
        <div className="bg-white/5 p-8 rounded-3xl border border-white/10 leading-9 text-lg">
          <p>تم تحليل الإمكانيات المادية والتقنية المتاحة (أجهزة، إنترنت، قاعات) لضمان نجاح عملية التعلم.</p>
        </div>
        <img 
          src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=800" 
          className="rounded-3xl border border-white/10 shadow-xl"
          alt="Environment"
        />
      </div>
    </div>
  );
}