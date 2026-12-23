import { CheckCircle2, Feather } from "lucide-react";
import { intro, closing, toFa } from "../data";

export function IntroSection() {
  return (
    <section id="intro" className="relative py-16 sm:py-24 bg-ivory pattern-dots">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="text-center mb-10 reveal">
          <span className="inline-flex items-center gap-2 rounded-full bg-emerald-deep text-gold-light px-5 py-1.5 text-sm font-bold">
            <Feather className="w-4 h-4" />
            مقدمه
          </span>
          <h2 className="font-amiri font-bold text-4xl sm:text-5xl text-emerald-deep mt-5">
            پیش‌گفتار کتاب
          </h2>
          <div className="flex items-center justify-center gap-3 mt-6">
            <span className="h-px w-20 bg-gradient-to-l from-transparent to-gold" />
            <span className="w-2 h-2 rotate-45 bg-gold" />
            <span className="h-px w-20 bg-gradient-to-r from-transparent to-gold" />
          </div>
          <p className="mt-4 text-sm text-ink/50">
            صفحهٔ <span className="font-amiri font-bold text-emerald-rich">{toFa(intro.page)}</span>
          </p>
        </div>

        <div className="rounded-[2rem] bg-white border border-gold/25 shadow-sm px-6 py-9 sm:px-10 reveal">
          <div className="space-y-5">
            {intro.paragraphs.map((p, i) => (
              <p key={i} className={`leading-9 text-ink/85 text-[15.5px] ${i === 0 ? "drop-cap" : ""}`}>
                {p}
              </p>
            ))}
          </div>
        </div>

        <div className="mt-8 rounded-3xl bg-gradient-to-br from-gold/15 to-parchment border border-gold/40 p-6 sm:p-8 reveal">
          <h3 className="font-amiri font-bold text-xl text-emerald-deep mb-4">نکات کلیدی مقدمه</h3>
          <ul className="space-y-3">
            {intro.keyPoints.map((kp, i) => (
              <li key={i} className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-rich shrink-0 mt-1" />
                <p className="leading-8 text-ink/85">{kp}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function ClosingSection() {
  return (
    <section id="closing" className="relative py-16 sm:py-24 bg-night text-white overflow-hidden">
      <div className="absolute inset-0 pattern-stars-light" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(15,81,50,0.5)_0%,rgba(7,31,24,0.95)_80%)]" />
      <div className="relative mx-auto max-w-4xl px-4 sm:px-6">
        <div className="frame-ornate rounded-[2rem] bg-emerald-deep/40 backdrop-blur-sm px-6 py-12 sm:px-12 text-center reveal">
          <h2 className="font-amiri font-bold text-4xl sm:text-5xl text-gold-gradient">سخن پایانی</h2>
          <div className="flex items-center justify-center gap-3 mt-6">
            <span className="h-px w-20 bg-gradient-to-l from-transparent to-gold/70" />
            <span className="w-2 h-2 rotate-45 bg-gold" />
            <span className="h-px w-20 bg-gradient-to-r from-transparent to-gold/70" />
          </div>
          <div className="mt-8 space-y-5 text-right max-w-2xl mx-auto">
            {closing.paragraphs.map((p, i) => (
              <p key={i} className="leading-9 text-emerald-50/90 text-[15.5px]">
                {p}
              </p>
            ))}
          </div>
          <p className="font-amiri text-2xl text-gold-light mt-10 leading-[2]">
            «اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَآلِ مُحَمَّدٍ»
          </p>
          <p className="text-emerald-100/60 text-sm mt-4">
            پایان کتاب — مختصری از زندگی‌نامه چهارده معصوم علیهم‌السلام
          </p>
        </div>
      </div>
    </section>
  );
}
