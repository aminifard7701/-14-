import {
  CalendarDays,
  CheckCircle2,
  Landmark,
  Lightbulb,
  Quote,
  ScrollText,
  Sparkles,
  BookOpenText,
  ListChecks,
  Languages,
  Flag,
  Info,
} from "lucide-react";
import type { Chapter } from "../data/types";
import { CHAPTER_SECTIONS } from "../data/types";
import { toFa } from "../data";

/* ---------------- Section heading ---------------- */
function SectionHeading({
  icon: Icon,
  title,
  page,
  id,
}: {
  icon: React.ElementType;
  title: string;
  page?: number;
  id?: string;
}) {
  return (
    <div id={id} className="scroll-mt-28 flex items-center gap-3 mt-14 mb-6 print-avoid-break">
      <span className="flex items-center justify-center w-11 h-11 rounded-2xl bg-emerald-deep text-gold-light shadow-md shrink-0">
        <Icon className="w-5 h-5" />
      </span>
      <h3 className="font-amiri font-bold text-2xl sm:text-3xl text-emerald-deep">{title}</h3>
      {page !== undefined && (
        <span className="mr-auto inline-flex items-center gap-1.5 rounded-full bg-parchment border border-gold/40 px-3 py-1 text-xs text-ink/60">
          صفحهٔ <span className="font-amiri font-bold text-emerald-rich text-sm">{toFa(page)}</span>
        </span>
      )}
    </div>
  );
}

/* ---------------- Timeline ---------------- */
function Timeline({ chapter }: { chapter: Chapter }) {
  return (
    <div className="relative">
      <div className="absolute right-[19px] sm:right-1/2 top-2 bottom-2 w-0.5 bg-gradient-to-b from-gold via-emerald-rich to-gold/40 sm:translate-x-1/2" />
      <ol className="space-y-6">
        {chapter.timeline.map((ev, i) => {
          const isRight = i % 2 === 0;
          return (
            <li key={i} className="relative flex sm:justify-start print-avoid-break">
              {/* dot */}
              <span className="absolute right-[11px] sm:right-1/2 sm:translate-x-1/2 top-4 z-10 flex items-center justify-center w-[18px] h-[18px] rounded-full bg-gold border-4 border-ivory shadow" />
              <div
                className={`mr-12 sm:mr-0 sm:w-[calc(50%-2rem)] ${
                  isRight ? "sm:ml-auto" : "sm:mr-auto"
                } rounded-2xl bg-white border border-gold/25 shadow-sm px-5 py-4 hover:shadow-md hover:border-gold/50 transition`}
              >
                <span className="inline-block rounded-full bg-emerald-deep text-gold-light text-xs font-bold px-3 py-1 mb-2">
                  {ev.year}
                </span>
                <h4 className="font-bold text-emerald-deep text-base mb-1">{ev.title}</h4>
                <p className="text-sm leading-7 text-ink/75">{ev.description}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/* ---------------- Facts infographic ---------------- */
function FactsGrid({ chapter }: { chapter: Chapter }) {
  return (
    <div className="rounded-3xl bg-gradient-to-br from-emerald-deep to-emerald-rich p-5 sm:p-8 pattern-stars-light shadow-lg print-avoid-break">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {chapter.facts.map((f, i) => (
          <div
            key={i}
            className="rounded-2xl bg-white/95 border border-gold/30 px-4 py-3.5 shadow-sm hover:-translate-y-0.5 hover:shadow-md transition"
          >
            <p className="text-xs font-bold text-gold-deep mb-1 flex items-center gap-1.5">
              <Info className="w-3.5 h-3.5" />
              {f.label}
            </p>
            <p className="font-bold text-emerald-deep leading-7 text-[15px]">{f.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------- Quotes ---------------- */
function QuoteCards({ chapter }: { chapter: Chapter }) {
  return (
    <div className="space-y-6">
      {chapter.quotes.map((q, i) => (
        <figure
          key={i}
          className="relative rounded-3xl bg-white border border-gold/30 shadow-sm overflow-hidden print-avoid-break"
        >
          <div className="absolute top-0 right-0 w-24 h-24 bg-gold/10 rounded-bl-full" />
          <Quote className="absolute top-4 left-4 w-8 h-8 text-gold/40" />
          <div className="relative px-6 py-6 sm:px-8">
            <blockquote className="font-amiri text-xl sm:text-2xl leading-[2.2] text-emerald-deep text-center">
              {q.arabic}
            </blockquote>
            <p className="text-center mt-3 text-ink/80 font-medium leading-8">
              «{q.translation}»
            </p>
            <div className="mt-5 rounded-2xl bg-parchment border border-dashed border-gold/50 px-5 py-4">
              <p className="flex items-center gap-2 font-bold text-emerald-rich text-sm mb-1.5">
                <Lightbulb className="w-4 h-4 text-gold-deep" />
                مفهوم ساده (به زبان خودمانی):
              </p>
              <p className="leading-8 text-ink/85 text-[15px]">{q.simpleMeaning}</p>
            </div>
          </div>
        </figure>
      ))}
    </div>
  );
}

/* ---------------- Key points ---------------- */
function KeyPoints({ chapter }: { chapter: Chapter }) {
  return (
    <div className="rounded-3xl bg-gradient-to-br from-gold/15 to-parchment border border-gold/40 p-6 sm:p-8 print-avoid-break">
      <ul className="space-y-3.5">
        {chapter.keyPoints.map((kp, i) => (
          <li key={i} className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-rich shrink-0 mt-1" />
            <p className="leading-8 text-ink/85">{kp}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------------- Glossary ---------------- */
function Glossary({ chapter }: { chapter: Chapter }) {
  return (
    <div className="rounded-3xl bg-white border border-gold/30 shadow-sm overflow-hidden print-avoid-break">
      <dl className="divide-y divide-sand/80">
        {chapter.glossary.map((g, i) => (
          <div key={i} className="flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-4 px-6 py-4 hover:bg-parchment/60 transition">
            <dt className="shrink-0 sm:w-44 font-bold text-emerald-deep flex items-center gap-2">
              <span className="w-1.5 h-1.5 rotate-45 bg-gold shrink-0" />
              {g.term}
            </dt>
            <dd className="leading-8 text-ink/80 text-[15px]">{g.meaning}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/* ---------------- Chapter ---------------- */
export default function ChapterView({ chapter }: { chapter: Chapter }) {
  const sp = chapter.sectionPages ?? {};
  return (
    <section
      id={`chapter-${chapter.id}`}
      className="chapter-section relative py-16 sm:py-20 bg-ivory pattern-dots"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        {/* Chapter header */}
        <header className="relative rounded-[2rem] bg-gradient-to-br from-emerald-deep via-emerald-rich to-teal-deep text-white overflow-hidden shadow-xl print-avoid-break">
          <div className="absolute inset-0 pattern-stars-light" />
          <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full border border-gold/20 spin-slow">
            <div className="absolute inset-8 rounded-full border border-dashed border-gold/25" />
          </div>
          <div className="relative px-6 py-10 sm:px-12 sm:py-12">
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <div className="relative shrink-0">
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-gradient-to-br from-gold-light via-gold to-gold-deep shadow-[0_0_40px_rgba(201,162,39,0.4)] flex items-center justify-center">
                  <div className="w-[86px] h-[86px] sm:w-[100px] sm:h-[100px] rounded-full bg-emerald-deep flex items-center justify-center">
                    <span className="font-amiri font-bold text-4xl sm:text-5xl text-gold-gradient leading-none pt-1">
                      {toFa(chapter.number)}
                    </span>
                  </div>
                </div>
                <Sparkles className="absolute -top-1 -right-1 w-5 h-5 text-gold-light float-slow" />
              </div>
              <div className="text-center sm:text-right">
                <p className="text-gold-light text-sm font-bold tracking-wide">
                  فصل {toFa(chapter.number)} از ۱۴
                </p>
                <h2 className="font-amiri font-bold text-4xl sm:text-5xl leading-[1.35] mt-1">
                  {chapter.name}{" "}
                  <span className="text-gold-light text-2xl sm:text-3xl">{chapter.honorific}</span>
                </h2>
                <p className="mt-2 text-emerald-50/85 text-base sm:text-lg">{chapter.subtitle}</p>
                <div className="mt-4 flex flex-wrap items-center justify-center sm:justify-start gap-2 text-xs">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-gold/30 px-3 py-1.5">
                    <CalendarDays className="w-3.5 h-3.5 text-gold-light" />
                    {chapter.dates}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-gold/30 px-3 py-1.5">
                    <Landmark className="w-3.5 h-3.5 text-gold-light" />
                    {chapter.era}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-gold/30 px-3 py-1.5">
                    <ScrollText className="w-3.5 h-3.5 text-gold-light" />
                    صفحهٔ <span className="font-amiri font-bold text-gold-light">{toFa(chapter.startPage ?? "")}</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Narrative */}
        <SectionHeading
          icon={BookOpenText}
          title={CHAPTER_SECTIONS[0].title}
          page={sp.narrative}
          id={`chapter-${chapter.id}-narrative`}
        />
        <div className="space-y-8">
          {chapter.narrative.map((block, i) => (
            <article key={i} className="rounded-3xl bg-white border border-gold/25 shadow-sm px-6 py-7 sm:px-9 print-avoid-break">
              <h4 className="font-amiri font-bold text-xl sm:text-2xl text-emerald-deep mb-4 flex items-center gap-2.5">
                <span className="w-2 h-2 rotate-45 bg-gold shrink-0" />
                {block.heading}
              </h4>
              <div className="space-y-4">
                {block.paragraphs.map((p, j) => (
                  <p key={j} className={`leading-9 text-ink/85 text-[15.5px] ${j === 0 ? "drop-cap" : ""}`}>
                    {p}
                  </p>
                ))}
              </div>
            </article>
          ))}
        </div>

        {/* Timeline */}
        <SectionHeading
          icon={CalendarDays}
          title={CHAPTER_SECTIONS[1].title}
          page={sp.timeline}
          id={`chapter-${chapter.id}-timeline`}
        />
        <Timeline chapter={chapter} />

        {/* Facts */}
        <SectionHeading
          icon={Info}
          title={CHAPTER_SECTIONS[2].title}
          page={sp.facts}
          id={`chapter-${chapter.id}-facts`}
        />
        <FactsGrid chapter={chapter} />

        {/* Quotes */}
        <SectionHeading
          icon={Quote}
          title={CHAPTER_SECTIONS[3].title}
          page={sp.quotes}
          id={`chapter-${chapter.id}-quotes`}
        />
        <QuoteCards chapter={chapter} />

        {/* Key points */}
        <SectionHeading
          icon={ListChecks}
          title={CHAPTER_SECTIONS[4].title}
          page={sp.keypoints}
          id={`chapter-${chapter.id}-keypoints`}
        />
        <KeyPoints chapter={chapter} />

        {/* Glossary */}
        <SectionHeading
          icon={Languages}
          title={CHAPTER_SECTIONS[5].title}
          page={sp.glossary}
          id={`chapter-${chapter.id}-glossary`}
        />
        <Glossary chapter={chapter} />

        {/* Summary */}
        <SectionHeading
          icon={Flag}
          title={CHAPTER_SECTIONS[6].title}
          page={sp.summary}
          id={`chapter-${chapter.id}-summary`}
        />
        <div className="rounded-3xl bg-emerald-deep text-white px-6 py-8 sm:px-10 pattern-stars-light shadow-lg print-avoid-break">
          <p className="leading-9 text-emerald-50/95 text-[15.5px]">{chapter.summary}</p>
          <div className="flex items-center justify-center gap-3 mt-6">
            <span className="h-px w-16 bg-gradient-to-l from-transparent to-gold/70" />
            <span className="w-2 h-2 rotate-45 bg-gold" />
            <span className="h-px w-16 bg-gradient-to-r from-transparent to-gold/70" />
          </div>
          <p className="text-center mt-3 text-gold-light font-amiri text-lg">
            پایان فصل {toFa(chapter.number)}
          </p>
        </div>
      </div>
    </section>
  );
}
