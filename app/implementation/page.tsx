/* eslint-disable @next/next/no-img-element */
export default function ImplementationPage() {
  return (
    <div className="min-h-screen bg-[#020617] text-white p-8 md:p-16 text-right" dir="rtl">
      <div className="max-w-4xl mx-auto">
        <a href="/development" className="text-green-400 hover:underline mb-8 inline-block">{"← السابق: التطوير"}</a>
        <header className="mb-12 border-r-8 border-green-500 pr-6">
          <h1 className="text-5xl font-black mb-4 text-green-500">4. مرحلة التنفيذ (Implementation)</h1>
          <p className="text-slate-400 text-lg">إطلاق الموقع التعليمي وإتاحته للتجربة الفعلية.</p>
        </header>

        {/* صورة معبرة عن تشغيل الموقع وإطلاقه للمستخدمين */}
        <div className="bg-green-900/20 p-4 rounded-[40px] border border-green-500/30 mb-10 text-center">
          <h2 className="text-2xl font-bold mb-4 text-green-300">إطلاق بيئة التعلم الرقمية</h2>
          <div className="overflow-hidden rounded-2xl border border-green-400/30 bg-slate-900 p-2 max-w-md mx-auto">
            <img 
              src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80" 
              alt="Website Launch" 
              className="w-full h-auto rounded-xl shadow-lg"
            />
          </div>
        </div>

        <div className="bg-green-900/20 p-8 rounded-2xl border border-green-500/30 mb-12">
          <p className="text-center text-slate-300 text-lg">
            تتضمن هذه الخطوة رفع وتثبيت بيئة التعلم على السيرفر المحلي لتكون جاهزة تماماً ومستقرة لاستقبال الطلاب وبدء تفاعلهم الفعلي مع المحتوى التعليمي.
          </p>
        </div>

        <a href="/evaluation" className="bg-green-600 hover:bg-green-700 px-10 py-4 rounded-full font-bold transition-all inline-block shadow-lg">
          انتقل لمرحلة التقويم 🏆
        </a>
      </div>
    </div>
  );
}