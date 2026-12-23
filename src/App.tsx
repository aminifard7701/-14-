
import { useEffect, useRef, useState } from "react";
import {
  ArrowUp,
  FileDown,
  BookOpen,
  BookmarkCheck,
} from "lucide-react";

import Cover from "./components/Cover";
import TableOfContents from "./components/TableOfContents";
import ChapterView from "./components/ChapterView";
import Sidebar from "./components/Sidebar";
import { IntroSection, ClosingSection } from "./components/Intro";
import { chapters } from "./data";

type SavedPosition = {
  y: number;
  anchorId: string;
  offset: number;
  label: string;
};

const STORAGE_KEY = "fourteen-book-reading-position-v2";

function readPosition(): SavedPosition | null {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value ? JSON.parse(value) : null;
  } catch {
    return null;
  }
}

export default function App() {
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);
  const [savedPosition, setSavedPosition] =
    useState<SavedPosition | null>(readPosition);

  const restoring = useRef(true);
  const saveTimer = useRef<number | null>(null);

  useEffect(() => {
    const previousRestoration = history.scrollRestoration;
    history.scrollRestoration = "manual";

    const savePosition = () => {
      if (restoring.current || window.scrollY < 100) return;

      const y = window.scrollY;

      const elements = Array.from(
        document.querySelectorAll<HTMLElement>(
          "#cover, #toc, #intro, [id^='chapter-'], #closing"
        )
      );

      const reached = elements.filter(
        (el) => el.getBoundingClientRect().top <= 150
      );

      const current = reached[reached.length - 1];

      const label =
        current?.querySelector("h1, h2, h3")
          ?.textContent?.replace(/\s+/g, " ")
          .trim() || current?.id || "مطالعه کتاب";

      const position: SavedPosition = {
        y,
        anchorId: current?.id || "",
        offset: current ? y - current.offsetTop : 0,
        label,
      };

      try {
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify(position)
        );
        setSavedPosition(position);
      } catch (error) {
        console.error("Save position error:", error);
      }
    };

    const scheduleSave = () => {
      if (restoring.current) return;

      if (saveTimer.current !== null) {
        window.clearTimeout(saveTimer.current);
      }

      saveTimer.current = window.setTimeout(
        savePosition,
        400
      );
    };

    const restorePosition = () => {
      const saved = readPosition();

      if (!saved) {
        restoring.current = false;
        return;
      }

      let target = saved.y;

      const anchor = saved.anchorId
        ? document.getElementById(saved.anchorId)
        : null;

      if (anchor) {
        target = anchor.offsetTop + saved.offset;
      }

      window.scrollTo(0, Math.max(0, target));

      setSavedPosition(saved);
      restoring.current = false;
    };

    const onScroll = () => {
      const h = document.documentElement;
      const total = h.scrollHeight - h.clientHeight;

      setProgress(
        total > 0
          ? (h.scrollTop / total) * 100
          : 0
      );

      setShowTop(h.scrollTop > 600);
      scheduleSave();
    };

    const onPageHide = () => {
      if (saveTimer.current !== null) {
        window.clearTimeout(saveTimer.current);
      }

      savePosition();
    };

    const restoreAfterLoad = async () => {
      if ("fonts" in document) {
        await document.fonts.ready;
      }

      requestAnimationFrame(() => {
        requestAnimationFrame(restorePosition);
      });
    };

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    window.addEventListener("pagehide", onPageHide);

    if (document.readyState === "complete") {
      restoreAfterLoad();
    } else {
      window.addEventListener(
        "load",
        restoreAfterLoad,
        { once: true }
      );
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pagehide", onPageHide);
      window.removeEventListener("load", restoreAfterLoad);

      if (saveTimer.current !== null) {
        window.clearTimeout(saveTimer.current);
      }

      history.scrollRestoration = previousRestoration;
    };
  }, []);

  const continueReading = () => {
    const saved = readPosition();
    if (!saved) return;

    const anchor = saved.anchorId
      ? document.getElementById(saved.anchorId)
      : null;

    const target = anchor
      ? anchor.offsetTop + saved.offset
      : saved.y;

    window.scrollTo(0, Math.max(0, target));
  };

  return (
    <div className="min-h-screen bg-ivory" dir="rtl">

      <header className="no-print fixed top-0 inset-x-0 z-50 bg-night/90 backdrop-blur border-b border-gold/25">

        <div className="mx-auto max-w-7xl px-4 sm:px-6 h-14 flex items-center gap-3">

          <a href="#cover" className="flex items-center gap-2.5 shrink-0">
            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-br from-gold-light to-gold-deep">
              <BookOpen className="w-4 h-4 text-emerald-deep" />
            </span>

            <span className="font-amiri font-bold text-gold-light text-sm sm:text-base leading-6 hidden sm:block">
              مختصری از زندگی‌نامه چهارده معصوم (ع)
            </span>
          </a>

          <div className="flex-1" />

          {savedPosition && (
            <button
              onClick={continueReading}
              className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 px-3 py-1.5 text-xs sm:text-sm text-gold-light hover:bg-gold/10 transition"
            >
              <BookmarkCheck className="w-4 h-4" />
              ادامه مطالعه
            </button>
          )}

          <a
            href="#toc"
            className="hidden md:inline-flex items-center gap-1.5 rounded-full border border-gold/40 px-4 py-1.5 text-sm text-gold-light hover:bg-gold/10 transition"
          >
            فهرست مطالب
          </a>

          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-l from-gold-deep via-gold to-gold-light px-3 sm:px-4 py-1.5 text-xs sm:text-sm font-bold text-emerald-deep shadow"
          >
            <FileDown className="w-4 h-4" />
            <span className="hidden sm:inline">
              دریافت کتاب PDF
            </span>
            <span className="sm:hidden">PDF</span>
          </button>

        </div>

        <div className="h-[3px] bg-white/10">
          <div
            className="h-full bg-gradient-to-l from-gold-light via-gold to-gold-deep transition-[width] duration-150"
            style={{ width: `${progress}%` }}
          />
        </div>

      </header>

      <Sidebar />

      <main className="xl:pr-64 pt-14">

        <Cover />

        <TableOfContents />

        <IntroSection />

        {chapters.map((ch) => (
          <ChapterView
            key={ch.id}
            chapter={ch}
          />
        ))}

        <ClosingSection />

      </main>

      <button
        onClick={() =>
          window.scrollTo({
            top: 0,
            behavior: "smooth",
          })
        }
        aria-label="بازگشت به بالا"
        className={`no-print fixed bottom-6 left-6 z-50 flex items-center justify-center w-12 h-12 rounded-full bg-emerald-deep text-gold-light shadow-xl border border-gold/40 transition-all hover:scale-110 ${
          showTop
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-4 pointer-events-none"
        }`}
      >
        <ArrowUp className="w-5 h-5" />
      </button>

    </div>
  );
}
