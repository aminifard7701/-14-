import { BookMarked, ListOrdered } from "lucide-react";
import { chapters, intro, TOTAL_PAGES, toFa } from "../data";
import { CHAPTER_SECTIONS } from "../data/types";

export default function TableOfContents() {
  return (
    <section id="toc" className="relative py-16 sm:py-24 bg-parchment pattern-dots">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        {/* Heading */}
        <div className="text-center mb-12 reveal">
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-deep text-gold-light px-5 py-1.5 text-sm font-bold">
            <BookMarked className="w-4 h-4" />
            فهرست مطالب
          </div>
          <h2 className="font-amiri font-bold text-4xl sm:text-5xl text-emerald-deep mt-5">
            فهرست کتاب
          </h2>
          <p className="mt-3 text-ink/60">
            روی هر عنوان کلیک کنید تا مستقیم به همان بخش بروید.
          </p>
          <div className="flex items-center justify-center gap-3 mt-6">
            <span className="h-px w-20 bg-gradient-to-l from-transparent to-gold" />
            <span className="w-2 h-2 rotate-45 bg-gold" />
            <span className="h-px w-20 bg-gradient-to-r from-transparent to-gold" />
          </div>
        </div>

        {/* Intro entry */}
        <a
          href="#intro"
          className="group flex items-center gap-4 rounded-2xl bg-white/80 border border-gold/30 px-5 py-4 shadow-sm hover:shadow-md hover:border-gold/60 transition mb-8 reveal"
        >
          <span className="flex items-center justify-center w-11 h-11 shrink-0 rounded-full bg-emerald-deep text-gold-light font-amiri font-bold text-lg">
            <ListOrdered className="w-5 h-5" />
          </span>
          <span className="font-bold text-lg text-emerald-deep">{intro.title}</span>
          <span className="toc-leader" />
          <span className="font-amiri font-bold text-emerald-rich text-lg">{toFa(intro.page)}</span>
        </a>

        {/* Chapters */}
        <div className="space-y-6">
          {chapters.map((ch) => (
            <article
              key={ch.id}
              className="rounded-3xl bg-white/85 border border-gold/25 shadow-sm overflow-hidden reveal"
            >
              {/* Chapter header row */}
              <a
                href={`#chapter-${ch.id}`}
                className="group flex items-center gap-4 px-5 py-4 bg-gradient-to-l from-emerald-deep to-emerald-rich text-white hover:from-emerald-rich hover:to-emerald-soft transition"
              >
                <span className="flex items-center justify-center w-12 h-12 shrink-0 rounded-full bg-gold text-emerald-deep font-amiri font-bold text-xl shadow">
                  {toFa(ch.number)}
                </span>
                <span className="min-w-0">
                  <span className="block font-bold text-lg leading-7">
                    فصل {toFa(ch.number)}: {ch.name} {ch.honorific}
                  </span>
                  <span className="block text-sm text-emerald-100/80 truncate">
                    {ch.subtitle}
                  </span>
                </span>
                <span className="toc-leader toc-leader-light" />
                <span className="font-amiri font-bold text-gold-light text-xl">
                  {toFa(ch.startPage ?? "")}
                </span>
              </a>

              {/* Sections */}
              <ul className="divide-y divide-sand/70">
                {CHAPTER_SECTIONS.map((sec) => (
                  <li key={sec.key}>
                    <a
                      href={`#chapter-${ch.id}-${sec.key}`}
                      className="group flex items-center gap-3 px-5 py-2.5 text-[15px] text-ink/80 hover:bg-parchment/70 hover:text-emerald-deep transition"
                    >
                      <span className="w-1.5 h-1.5 rotate-45 bg-gold shrink-0 group-hover:bg-emerald-rich transition" />
                      <span>{sec.title}</span>
                      <span className="toc-leader" />
                      <span className="font-amiri text-emerald-rich font-bold">
                        {toFa(ch.sectionPages?.[sec.key] ?? "")}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* Closing entry + total pages */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl bg-emerald-deep text-white px-6 py-5 reveal">
          <a href="#closing" className="font-bold text-lg hover:text-gold-light transition">
            سخن پایانی
          </a>
          <span className="text-emerald-100/80 text-sm">
            مجموع صفحات کتاب: <span className="font-amiri font-bold text-gold-light text-lg">{toFa(TOTAL_PAGES)}</span> صفحه
          </span>
        </div>
      </div>
    </section>
  );
}
