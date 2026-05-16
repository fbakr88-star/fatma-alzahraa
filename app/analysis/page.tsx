import Link from 'next/link';

export default function AnalysisPage() {
  return (
    <div className="min-h-screen bg-[#020617] text-white p-8 md:p-16 text-right" dir="rtl">
      <div className="max-w-6xl mx-auto">
        <Link href="/" className="text-amber-500 hover:text-white mb-10 inline-block font-bold transition-all">
          ← العودة للرئيسية
        </Link>

        <header className="mb-16 border-r-8 border-amber-500 pr-6">
          <h1 className="text-5xl md:text-7xl font-black mb-6">مرحلة التحليل</h1>
          <p className="text-slate-400 text-xl leading-relaxed max-w-4xl">
            تعتبر مرحلة التحليل هي حجر الأساس في نموذج ADDIE للتصميم التعليمي.
          </p>
        </header>

        <section className="mb-20">
          <h2 className="text-3xl font-bold mb-8 text-amber-500 border-r-4 border-amber-500 pr-4">فيديو شرح النموذج</h2>
          <div className="aspect-video w-full rounded-[40px] overflow-hidden border border-white/10 shadow-2xl bg-slate-900">
            <iframe 
              className="w-full h-full"
              src="https://www.youtube.com/embed/JZdv5lrJs4U" 
              allowFullScreen
            ></iframe>
          </div>
        </section>

        <div className="bg-amber-500/5 p-10 rounded-[40px] border border-amber-500/20 text-center">
          <h3 className="text-2xl font-bold mb-6 text-white">أهمية التحليل</h3>
          <p className="text-slate-400 leading-8">
            التحليل يضمن أننا لا نبني مجرد موقع، بل نبني بيئة تعليمية تحل مشكلة حقيقية لدى المتعلم.
          </p>
        </div>

        <div className="text-center pt-10">
          <Link href="/design" className="bg-amber-600 hover:bg-amber-500 text-slate-950 px-16 py-6 rounded-full text-2xl font-black transition-all inline-block shadow-2xl">
            الانتقال لمرحلة التصميم ←
          </Link>
        </div>
      </div>
    </div>
  );
}