/* eslint-disable @next/next/no-img-element */
export default function DevelopmentPage() {
  return (
    <div className="min-h-screen bg-[#020617] text-white p-8 md:p-16 text-right" dir="rtl">
      <div className="max-w-4xl mx-auto">
        <a href="/design" className="text-purple-400 hover:underline mb-8 inline-block">{"← السابق: التصميم"}</a>
        <header className="mb-12 border-r-8 border-purple-500 pr-6">
          <h1 className="text-5xl font-black mb-4 text-purple-500">3. مرحلة التطوير (Development)</h1>
          <p className="text-slate-400 text-lg">الإنتاج الفعلي للوسائط وكتابة الأكواد البرمجية للموقع.</p>
        </header>

        {/* صورة معبرة عن التطوير والبرمجة */}
        <div className="bg-purple-900/20 p-4 rounded-[40px] border border-purple-500/30 mb-10 text-center">
          <h2 className="text-2xl font-bold mb-4 text-purple-300">الإنتاج والبرمجة الفعلية</h2>
          <div className="overflow-hidden rounded-2xl border border-purple-400/30 bg-slate-900 p-2 max-w-md mx-auto">
            <img 
              src="https://images.unsplash.com/photo-1607799279861-4dd421887fb3?auto=format&fit=crop&w=600&q=80" 
              alt="Coding and Development" 
              className="w-full h-auto rounded-xl shadow-lg"
            />
          </div>
        </div>

        <div className="bg-white/5 p-8 rounded-2xl border-r-4 border-purple-400 mb-12">
          <p className="text-xl text-slate-300 leading-relaxed">
            في هذه المرحلة يتم تحويل التصميم والسيناريو إلى منتج حقيقي، حيث يتم بناء الهيكل البرمجي للموقع باستخدام التقنيات الحديثة، وتجهيز ملفات الملتي ميديا ودمجها برمجياً لتعمل بثبات كامل.
          </p>
        </div>

        <a href="/implementation" className="bg-purple-600 hover:bg-purple-700 px-10 py-4 rounded-full font-bold transition-all inline-block shadow-lg">
          انتقل لمرحلة التنفيذ 🚀
        </a>
      </div>
    </div>
  );
}