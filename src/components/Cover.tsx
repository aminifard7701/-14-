import { BookOpen, ChevronDown, Sparkles } from "lucide-react";

export default function Cover() {
  return (
    <section
      id="cover"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-night text-white"
    >
      {/* Background layers */}
      <div className="absolute inset-0 pattern-stars-light" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(15,81,50,0.55)_0%,rgba(7,31,24,0.95)_75%)]" />
      {/* Rotating medallion decoration */}
      <div className="absolute -top-40 -left-40 w-[480px] h-[480px] rounded-full border border-gold/15 spin-slow">
        <div className="absolute inset-10 rounded-full border border-dashed border-gold/20" />
        <div className="absolute inset-24 rounded-full border border-gold/10" />
      </div>
      <div className="absolute -bottom-48 -right-48 w-[560px] h-[560px] rounded-full border border-gold/15 spin-slow">
        <div className="absolute inset-12 rounded-full border border-dashed border-gold/20" />
        <div className="absolute inset-28 rounded-full border border-gold/10" />
      </div>

      <div className="relative z-10 w-full max-w-3xl mx-4 my-10">
        <div className="frame-ornate rounded-[2rem] bg-emerald-deep/40 backdrop-blur-sm px-6 py-14 sm:px-14 sm:py-16 text-center shadow-[0_40px_120px_rgba(0,0,0,0.6)]">
          {/* Bismillah */}
          <p className="font-amiri text-2xl sm:text-3xl text-gold-light/90 leading-relaxed">
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِیمِ
          </p>

          {/* Medallion with 14 */}
          <div className="relative mx-auto mt-8 mb-8 w-28 h-28 sm:w-32 sm:h-32">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-gold-light via-gold to-gold-deep shadow-[0_0_50px_rgba(201,162,39,0.45)]" />
            <div className="absolute inset-[6px] rounded-full bg-emerald-deep flex items-center justify-center">
              <span className="font-amiri text-5xl sm:text-6xl font-bold text-gold-gradient leading-none pt-2">
                ۱۴
              </span>
            </div>
            <Sparkles className="absolute -top-2 -right-2 w-6 h-6 text-gold-light float-slow" />
            <Sparkles className="absolute -bottom-2 -left-2 w-5 h-5 text-gold-light float-slow" />
          </div>

          {/* Title */}
          <h1 className="font-amiri font-bold text-2xl sm:text-4xl leading-[1.4] px-1 text-gold-gradient drop-shadow-lg">
            مختصری از زندگی‌نامه
          </h1>
          <h2 className="font-amiri font-bold text-text-xl sm:text-3xl leading-[1.5] mt-2 text-white">
            چهارده معصوم <span className="text-gold-light">(علیهم‌السلام)</span>
          </h2>

          {/* Divider */}
          <div className="flex items-center justify-center gap-3 mt-8">
            <span className="h-px w-16 sm:w-24 bg-gradient-to-l from-transparent to-gold/70" />
            <span className="w-2.5 h-2.5 rotate-45 bg-gold" />
            <span className="h-px w-16 sm:w-24 bg-gradient-to-r from-transparent to-gold/70" />
          </div>

          <p className="mt-7 text-base sm:text-lg leading-9 text-emerald-50/85 max-w-xl mx-auto">
            روایتی ساده و روان از زندگی پیامبر اکرم (ص) و سیزده امام معصوم؛
            <br />
            همراه با خط زمانی، سخنان و مفهوم ساده، نکات کلیدی و واژه‌نامه
          </p>

          {/* Meta badges */}
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-1.5 text-sm text-gold-light">
              <BookOpen className="w-4 h-4" />
              ۱۴ فصل
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-1.5 text-sm text-gold-light">
              <Sparkles className="w-4 h-4" />
              با توضیح ساده و خودمانی
            </span>
          </div>

          <a
            href="#toc"
            className="group mt-11 inline-flex items-center gap-2 rounded-full bg-gradient-to-l from-gold-deep via-gold to-gold-light px-8 py-3.5 font-bold text-emerald-deep shadow-[0_10px_30px_rgba(201,162,39,0.35)] transition-transform hover:scale-105"
          >
            شروع مطالعه
            <ChevronDown className="w-5 h-5 transition-transform group-hover:translate-y-1" />
          </a>
        </div>

        <p className="mt-6 text-center text-xs text-emerald-100/50">
          برای دریافت نسخهٔ PDF کتاب، از دکمهٔ «چاپ / PDF» در بالای صفحه استفاده کنید.
        </p>
      </div>
    </section>
  );
}
