/* eslint-disable @next/next/no-img-element */
export default function DesignPage() {
  return (
    <div className="min-h-screen bg-[#020617] text-white p-8 md:p-16 text-right" dir="rtl">
      <div className="max-w-4xl mx-auto">
        <a href="/analysis" className="text-blue-400 hover:underline mb-8 inline-block">{"← السابق: التحليل"}</a>
        <header className="mb-12 border-r-8 border-blue-500 pr-6">
          <h1 className="text-5xl font-black mb-4 text-blue-500">2. مرحلة التصميم (Design)</h1>
          <p className="text-slate-400 text-lg">وضع المخطط التفصيلي والسيناريو التعليمي.</p>
        </header>
        
        {/* صــورة الـ Storyboard الحقيقية والمباشرة */}
        <div className="bg-blue-900/20 p-4 rounded-[40px] border border-blue-500/30 mb-10 text-center">
          <h2 className="text-2xl font-bold mb-4 text-blue-300">مخطط السيناريو (Storyboard)</h2>
          <div className="overflow-hidden rounded-2xl border border-blue-400/30 bg-slate-900 p-2 max-w-md mx-auto">
            <img 
              src="https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=600&q=80" 
              alt="Storyboard Design" 
              className="w-full h-auto rounded-xl shadow-lg"
            />
          </div>
          <p className="text-slate-400 text-sm mt-4">لوحة السيناريو التفاعلية لربط الأهداف بعناصر الملتي ميديا.</p>
        </div>
        
        <a href="/development" className="bg-blue-600 hover:bg-blue-700 px-10 py-4 rounded-full font-bold transition-all inline-block shadow-lg">انتقل لمرحلة التطوير ⚙️</a>
      </div>
    </div>
  );
}