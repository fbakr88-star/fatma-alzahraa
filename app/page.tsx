import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#020617] text-white flex items-center justify-center p-6 text-right relative overflow-hidden" dir="rtl">
      
      {/* تأثيرات جمالية في الخلفية */}
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-amber-500/10 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-blue-500/5 blur-[100px] rounded-full"></div>

      <main className="max-w-4xl w-full bg-slate-900/40 backdrop-blur-xl border border-white/10 rounded-[60px] p-12 md:p-24 text-center shadow-2xl z-10">
        
        {/* شعار صغير أو جملة علوية */}
        <div className="mb-8">
          <span className="bg-amber-500/20 text-amber-500 px-6 py-2 rounded-full text-sm font-bold tracking-widest uppercase">
            Educational Technology Project
          </span>
        </div>

        {/* العنوان الكبير */}
        <h1 className="text-6xl md:text-8xl font-black mb-6 tracking-tight">
          نموذج <span className="text-amber-500">ADDIE</span>
        </h1>
        
        <p className="text-2xl md:text-3xl text-slate-300 mb-4 font-light">
          التصميم التعليمي برؤية حديثة
        </p>

        {/* اسمك - عشان نثبت الملكية */}
        <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent my-10"></div>
        
        <p className="text-xl text-slate-400 mb-12">
          إعداد الطالبة: <span className="text-white font-bold text-2xl decoration-amber-500 underline underline-offset-8">فاطمة الزهراء بخيت</span>
        </p>

        {/* أزرار التنقل */}
        <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
          <Link 
            href="/pre-test" 
            className="group relative bg-amber-600 hover:bg-amber-500 text-slate-950 px-14 py-5 rounded-full text-2xl font-black transition-all shadow-[0_15px_40px_rgba(217,119,6,0.4)] hover:scale-105 active:scale-95"
          >
            ابدأ الاختبار القبلي
            <span className="absolute inset-0 rounded-full bg-white/20 scale-0 group-hover:scale-100 transition-transform duration-500"></span>
          </Link>

          <Link 
            href="/analysis" 
            className="text-white hover:text-amber-500 border border-white/10 hover:border-amber-500/50 bg-white/5 px-14 py-5 rounded-full text-xl font-bold transition-all backdrop-blur-sm"
          >
            استكشاف المحتوى
          </Link>
        </div>

        {/* فوتر بسيط */}
        <p className="mt-16 text-slate-500 text-sm italic">
          قسم تكنولوجيا التعليم - كلية التربية النوعية
        </p>
      </main>
    </div>
  );
}