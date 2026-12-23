import { useEffect, useState } from "react";
import { ArrowUp, FileDown, BookOpen } from "lucide-react";
import Cover from "./components/Cover";
import TableOfContents from "./components/TableOfContents";
import ChapterView from "./components/ChapterView";
import Sidebar from "./components/Sidebar";
import { IntroSection, ClosingSection } from "./components/Intro";
import { chapters } from "./data";

export default function App() {
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const total = h.scrollHeight - h.clientHeight;
      setProgress(total > 0 ? (h.scrollTop / total) * 100 : 0);
      setShowTop(h.scrollTop > 600);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-ivory" dir="rtl">
      {/* Top bar */}
      <header className="no-print fixed top-0 inset-x-0 z-50 bg-night/90 backdrop-blur border-b border-gold/25">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 h-14 flex items-center gap-3">
          <a href="#cover" className="flex items-center gap-2.5 shrink-0">
            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-br from-gold-light to-gold-deep">
              <BookOpen className="w-4 h-4 text-emerald-deep" />
            </span>
            <span className="font-amiri font-bold text-gold-light text-base sm:text-lg leading-6 hidden sm:block">
              مختصری از زندگی‌نامه چهارده معصوم (ع)
            </span>
          </a>
          <div className="flex-1" />
          <a
            href="#toc"
            className="hidden md:inline-flex items-center gap-1.5 rounded-full border border-gold/40 px-4 py-1.5 text-sm text-gold-light hover:bg-gold/10 transition"
          >
            فهرست مطالب
          </a>
          <button
            onClick={() => window.print()}
            aria-label="دریافت کتاب به صورت PDF"
            title="برای ذخیره کتاب، در پنجره بازشده گزینه Save as PDF را انتخاب کنید"
            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-l from-gold-deep via-gold to-gold-light px-4 py-1.5 text-sm font-bold text-emerald-deep shadow hover:scale-[1.03] transition"
          >
            <FileDown className="w-4 h-4" />
            دریافت کتاب PDF
          </button>
        </div>
        {/* Progress bar */}
        <div className="h-[3px] bg-white/10">
          <div
            className="h-full bg-gradient-to-l from-gold-light via-gold to-gold-deep transition-[width] duration-150"
            style={{ width: `${progress}%` }}
          />
        </div>
      </header>

      <Sidebar />

      {/* Main content (offset for sidebar on xl screens) */}
      <main className="xl:pr-64 pt-14">
        <Cover />
        <TableOfContents />
        <IntroSection />
        {chapters.map((ch) => (
          <ChapterView key={ch.id} chapter={ch} />
        ))}
        <ClosingSection />
      </main>

      {/* Back to top */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="بازگشت به بالا"
        className={`no-print fixed bottom-6 left-6 z-50 flex items-center justify-center w-12 h-12 rounded-full bg-emerald-deep text-gold-light shadow-[0_10px_30px_rgba(11,61,46,0.4)] border border-gold/40 transition-all hover:scale-110 ${
          showTop ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
        }`}
      >
        <ArrowUp className="w-5 h-5" />
      </button>
    </div>
  );
}
