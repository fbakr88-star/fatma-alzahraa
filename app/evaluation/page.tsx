/* eslint-disable @next/next/no-img-element */
export default function EvaluationPage() {
  return (
    <div className="min-h-screen bg-[#020617] text-white p-8 md:p-16 text-right" dir="rtl">
      <div className="max-w-5xl mx-auto">
        <a href="/implementation" className="text-amber-400 hover:underline mb-8 inline-block">{"← السابق: التنفيذ"}</a>
        <header className="mb-12 border-r-8 border-amber-500 pr-6">
          <h1 className="text-6xl font-black mb-4 text-amber-500">5. مرحلة التقويم (Evaluation)</h1>
          <p className="text-slate-400 text-lg">قياس كفاءة المنتج التعليمي ومدى تحقيقه للأهداف.</p>
        </header>
        
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          {/* صــورة الإحصائيات الحقيقية والمباشرة */}
          <div className="rounded-[40px] border border-amber-500/30 bg-slate-900 p-4 text-center max-w-sm mx-auto">
            <img 
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80" 
              alt="Evaluation Analytics" 
              className="w-full h-auto rounded-3xl shadow-xl mb-4"
            />
            <h3 className="font-bold text-amber-400 text-lg">لوحة قياس المخرجات التعليمية</h3>
          </div>
          
          <div className="bg-white/5 p-8 rounded-2xl border-r-4 border-amber-500">
            <p className="text-slate-300 text-lg leading-relaxed">يتم جمع البيانات حول أداء الطلاب ورضاهم عن الموقع والواجهات، وذلك للتحقق من كفاءة بيئة التعلم وإقرار التحسينات وتطوير المحتوى مستقبلاً.</p>
          </div>
        </div>
        
        <div className="text-center">
          <a href="/quiz" className="bg-amber-500 hover:bg-amber-600 text-black px-16 py-6 rounded-full text-3xl font-black transition-all inline-block shadow-2xl">ابدأ الاختبار النهائي 📝</a>
        </div>
      </div>
    </div>
  );
}