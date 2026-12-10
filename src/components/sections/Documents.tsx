"use client";

import { asset } from "@/lib/paths";
import { Clock3, Download, ExternalLink, FileText, FileType2, FolderOpen, Link2, MessageCircle, type LucideIcon } from "lucide-react";
import { documents, documentsFolderUrl, type DocumentKind } from "@/data/site";
import { useLanguage } from "@/i18n/LanguageProvider";
import { SectionHeading } from "../ui/SectionHeading";
import { Cloud, Sparkle, Star, Wave } from "../decor/Shapes";

const kindStyle: Record<DocumentKind, { icon: LucideIcon; box: string }> = {
  pdf: { icon: FileText, box: "bg-pink text-pink-deep" },
  docx: { icon: FileType2, box: "bg-sky text-sky-deep" },
  drive: { icon: FolderOpen, box: "bg-mint text-mint-deep" },
  link: { icon: Link2, box: "bg-lavender text-lavender-deep" },
};

/** Скачивать можно только локальные файлы из public/documents. */
const isLocalFile = (href: string) => href.startsWith("/");

export function Documents() {
  const { t, locale } = useLanguage();
  const d = t.documents;

  return (
    <section
      id="documents"
      aria-labelledby="documents-title"
      className="relative overflow-hidden bg-[linear-gradient(180deg,#f3fbfe_0%,#f6f1ff_45%,#fdf9ff_100%)] pt-12 pb-12 sm:pt-14 sm:pb-14 lg:pt-12 lg:pb-12"
    >
      <Wave className="absolute inset-x-0 -top-px h-6 w-full sm:h-9" color="#f3fbfe" flip />
      {/* Лёгкий сказочный фон: пара облачков и звёздочки — без крупных пятен */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <Cloud className="absolute top-[16%] left-[4%] w-14 animate-drift opacity-90 sm:w-20" />
        <Cloud className="absolute right-[5%] bottom-[14%] hidden w-16 animate-drift opacity-80 md:block" />
        <Star className="absolute top-[5%] right-[8%] w-4 animate-twinkle sm:top-[14%] sm:right-[13%] sm:w-5" color="#FFD84D" />
        <Sparkle className="absolute top-[42%] left-[11%] hidden w-3 animate-twinkle md:block" color="#C9B3F5" />
        <Sparkle className="absolute right-[18%] bottom-[26%] w-2.5 animate-twinkle" color="#8FD3EA" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading id="documents" title={d.title} subtitle={d.subtitle} tone="lavender" compact />

        {documents.length > 0 ? (
          <ul className="mx-auto mt-7 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {documents.map((doc) => {
              const s = kindStyle[doc.kind];
              const Icon = s.icon;
              const local = isLocalFile(doc.href);
              return (
                <li key={doc.href} data-reveal className="flex flex-col rounded-[26px] bg-white p-5 shadow-soft ring-1 ring-line">
                  <div className="flex items-start gap-3.5">
                    <span className={`grid size-12 shrink-0 place-items-center rounded-2xl ${s.box}`}>
                      <Icon className="size-6" aria-hidden />
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-[1.05rem] leading-snug font-extrabold text-ink">{doc.title[locale]}</h3>
                      <p className="mt-1 text-sm font-bold text-ink-soft">
                        {d.kinds[doc.kind]}
                        {doc.note ? ` · ${doc.note[locale]}` : ""}
                      </p>
                    </div>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2">
                    <a
                      href={asset(doc.href)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-lavender-deep px-4 py-2 text-sm font-extrabold text-white transition-colors hover:bg-[#523a9c]"
                    >
                      <ExternalLink className="size-4" aria-hidden />
                      {d.open}
                    </a>
                    {local && (
                      <a
                        href={asset(doc.href)}
                        download
                        className="inline-flex items-center gap-1.5 rounded-full bg-lavender-soft px-4 py-2 text-sm font-extrabold text-lavender-deep ring-1 ring-lavender transition-colors hover:bg-lavender"
                      >
                        <Download className="size-4" aria-hidden />
                        {d.download}
                      </a>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        ) : (
          <div
            data-reveal
            className="relative mx-auto mt-6 max-w-3xl overflow-hidden rounded-[28px] bg-[linear-gradient(135deg,#ffffff_0%,#fbf8ff_55%,#eef8fd_100%)] p-5 shadow-soft ring-1 ring-lavender sm:mt-7 sm:rounded-[32px] sm:p-7"
          >
            {/* Звёздочки на карточке */}
            <Sparkle className="absolute top-4 right-5 w-3 animate-twinkle" color="#D9C7FA" />
            <Sparkle className="absolute bottom-5 left-[46%] hidden w-2.5 animate-twinkle sm:block" color="#A9E4F5" />

            <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:items-center sm:gap-7 sm:text-left">
              {/* Иллюстрация: стопка листочков с папкой и звездой */}
              <div aria-hidden className="relative h-24 w-28 shrink-0 sm:h-32 sm:w-36">
                <span className="absolute inset-x-1 bottom-0 h-3 rounded-full bg-lavender-soft blur-[2px]" />
                <span className="absolute top-2 left-3 h-[70%] w-[52%] -rotate-10 rounded-xl bg-sky-soft ring-2 ring-sky" />
                <span className="absolute top-0 right-3 flex h-[72%] w-[52%] rotate-6 flex-col gap-1.5 rounded-xl bg-white p-2.5 ring-2 ring-lavender">
                  <span className="h-1.5 w-4/5 rounded-full bg-lavender" />
                  <span className="h-1.5 w-full rounded-full bg-lavender-soft" />
                  <span className="h-1.5 w-3/5 rounded-full bg-lavender-soft" />
                </span>
                <span className="absolute bottom-2 left-1/2 grid h-[48%] w-[80%] -translate-x-1/2 place-items-center rounded-[16px] bg-lavender text-lavender-deep shadow-soft">
                  <FolderOpen className="size-7 sm:size-8" />
                </span>
                <Star className="absolute -top-1 -right-1 w-5 animate-twinkle sm:w-6" color="#FFD84D" />
              </div>

              <div className="min-w-0">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-soft px-3 py-1 text-xs font-extrabold text-sky-deep ring-1 ring-sky sm:text-[0.8rem]">
                  <Clock3 className="size-3.5" aria-hidden />
                  {d.emptyBadge}
                </span>
                <h3 className="mt-2.5 text-lg leading-snug font-bold text-ink sm:text-xl">{d.emptyTitle}</h3>
                <p className="mt-1.5 text-[0.95rem] leading-relaxed text-ink-soft">{d.emptyText}</p>
                <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5 sm:justify-start">
                  <a
                    href={documentsFolderUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-lavender-deep px-5 py-2.5 text-[0.95rem] font-extrabold text-white shadow-soft transition-colors hover:bg-[#523a9c]"
                  >
                    <FolderOpen className="size-4.5" aria-hidden />
                    {d.viewFolder}
                    <ExternalLink className="size-3.5 opacity-80" aria-hidden />
                  </a>
                  <a
                    href="#contacts"
                    className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-[0.95rem] font-extrabold text-lavender-deep ring-1 ring-lavender transition-colors hover:bg-lavender-soft"
                  >
                    <MessageCircle className="size-4.5" aria-hidden />
                    {d.emptyCta}
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
