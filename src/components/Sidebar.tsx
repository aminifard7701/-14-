
import { useEffect, useState } from "react";
import {
  BookOpen,
  Home,
  ListTree,
  Search,
  X,
  ChevronDown,
  ChevronLeft,
} from "lucide-react";
import { chapters, toFa } from "../data";

const chapterTopics = [
  { id: "facts", title: "مشخصات و اطلاعات" },
  { id: "narrative", title: "زندگی‌نامه و سیره" },
  { id: "timeline", title: "خط زمانی زندگی" },
  { id: "quotes", title: "سخنان و مفهوم ساده" },
  { id: "keypoints", title: "نکات کلیدی" },
  { id: "glossary", title: "واژه‌نامه" },
  { id: "summary", title: "جمع‌بندی" },
];

export default function Sidebar() {
  const [active, setActive] = useState<string>("cover");
  const [query, setQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openChapters, setOpenChapters] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const ids = [
      "cover",
      "toc",
      "intro",
      ...chapters.map((c) => `chapter-${c.id}`),
      "closing",
    ];

    const onScroll = () => {
      const y = window.scrollY + window.innerHeight * 0.35;
      let current = "cover";

      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= y) current = id;
      }

      setActive(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const filtered = chapters.filter(
    (c) =>
      !query ||
      c.name.includes(query) ||
      c.subtitle.includes(query) ||
      String(c.number).includes(query)
  );

  const itemCls = (id: string) =>
    `flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm transition ${
      active === id
        ? "bg-emerald-deep text-gold-light font-bold shadow"
        : "text-ink/70 hover:bg-parchment hover:text-emerald-deep"
    }`;

  const menuContent = (
    <>
      <div className="px-4 pt-5 pb-3 border-b border-sand flex items-center justify-between">
        <p className="font-amiri font-bold text-emerald-deep text-lg leading-7">
          مختصری از زندگی‌نامه
          <br />
          چهارده معصوم (ع)
        </p>

        <button
          onClick={() => setMobileOpen(false)}
          className="xl:hidden p-2 rounded-full hover:bg-parchment"
          aria-label="بستن فهرست"
        >
          <X className="w-5 h-5 text-emerald-deep" />
        </button>
      </div>

      <div className="px-4 py-3 border-b border-sand">
        <label className="flex items-center gap-2 rounded-xl bg-parchment border border-gold/30 px-3 py-2">
          <Search className="w-4 h-4 text-ink/50 shrink-0" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="جستجو در فصل‌ها..."
            className="w-full bg-transparent text-sm outline-none placeholder:text-ink/40"
          />
        </label>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-1">
        <a
          href="#cover"
          onClick={() => setMobileOpen(false)}
          className={itemCls("cover")}
        >
          <Home className="w-4 h-4 shrink-0" />
          جلد کتاب
        </a>

        <a
          href="#toc"
          onClick={() => setMobileOpen(false)}
          className={itemCls("toc")}
        >
          <ListTree className="w-4 h-4 shrink-0" />
          فهرست مطالب
        </a>

        <a
          href="#intro"
          onClick={() => setMobileOpen(false)}
          className={itemCls("intro")}
        >
          <BookOpen className="w-4 h-4 shrink-0" />
          مقدمه
        </a>

        <div className="pt-2 pb-1 px-3 text-[11px] font-bold text-ink/40">
          فصل‌ها
        </div>

        {filtered.map((c) => (
          <div key={c.id} className="space-y-1">
            <div className="flex items-center gap-1">
              <a
                href={`#chapter-${c.id}`}
                onClick={() => setMobileOpen(false)}
                className={`${itemCls(`chapter-${c.id}`)} flex-1 min-w-0`}
              >
                <span
                  className={`flex items-center justify-center w-6 h-6 rounded-full text-[11px] font-amiri font-bold shrink-0 ${
                    active === `chapter-${c.id}`
                      ? "bg-gold text-emerald-deep"
                      : "bg-parchment text-emerald-rich"
                  }`}
                >
                  {toFa(c.number)}
                </span>

                <span className="truncate">
                  {c.name} {c.honorific}
                </span>
              </a>

              <button
                type="button"
                onClick={() =>
                  setOpenChapters((prev) => ({
                    ...prev,
                    [c.id]: !prev[c.id],
                  }))
                }
                aria-label={`نمایش موضوعات ${c.name}`}
                aria-expanded={!!openChapters[c.id]}
                className="flex items-center justify-center w-8 h-8 rounded-lg text-emerald-deep hover:bg-parchment shrink-0"
              >
                {openChapters[c.id] ? (
                  <ChevronDown className="w-4 h-4" />
                ) : (
                  <ChevronLeft className="w-4 h-4" />
                )}
              </button>
            </div>

            {openChapters[c.id] && (
              <div className="mr-7 pr-3 border-r-2 border-gold/40 space-y-1 py-1">
                {chapterTopics.map((topic) => (
                  <a
                    key={topic.id}
                    href={`#chapter-${c.id}-${topic.id}`}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-2 rounded-lg px-2.5 py-2 text-xs text-ink/70 hover:bg-parchment hover:text-emerald-deep transition"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
                    <span>{topic.title}</span>
                  </a>
                ))}
              </div>
            )}
          </div>
        ))}

        {filtered.length === 0 && (
          <p className="px-3 py-4 text-sm text-ink/50">
            فصلی یافت نشد.
          </p>
        )}

        <a
          href="#closing"
          onClick={() => setMobileOpen(false)}
          className={itemCls("closing")}
        >
          <BookOpen className="w-4 h-4 shrink-0" />
          سخن پایانی
        </a>
      </nav>

      <div className="px-4 py-3 border-t border-sand text-[11px] text-ink/45 text-center">
        ۱۴ فصل • ۷ بخش در هر فصل
      </div>
    </>
  );

  return (
    <>
      {/* فهرست کناری ویندوز */}
      <aside className="no-print hidden xl:flex flex-col fixed right-0 top-0 h-full w-64 z-40 bg-white/90 backdrop-blur border-l border-gold/25 shadow-[-10px_0_40px_rgba(11,61,46,0.08)]">
        {menuContent}
      </aside>

      {/* دکمه شناور موبایل */}
      <div className="no-print xl:hidden">
        <button
          onClick={() => setMobileOpen(true)}
          aria-label="نمایش فهرست مطالب"
          aria-expanded={mobileOpen}
          className="fixed bottom-6 right-5 z-50 flex items-center gap-2 rounded-full bg-emerald-deep text-gold-light border border-gold/50 px-5 py-3 shadow-xl font-bold"
        >
          <ListTree className="w-5 h-5" />
          فهرست مطالب
        </button>

        {mobileOpen && (
          <div
            className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          >
            <aside
              role="dialog"
              aria-modal="true"
              aria-label="فهرست مطالب کتاب"
              onClick={(e) => e.stopPropagation()}
              className="absolute right-0 top-0 h-full w-[min(88vw,360px)] flex flex-col bg-white shadow-2xl"
            >
              {menuContent}
            </aside>
          </div>
        )}
      </div>
    </>
  );
}
