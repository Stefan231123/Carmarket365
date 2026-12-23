import { Fragment, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SEO } from "@/components/SEO";
import { useTranslation } from "@/hooks/useTranslation";
import { openCookieSettings } from "@/components/CookieConsent";
import type { LegalContent, LegalDocKey, LegalSection } from "@shared/legal/types";
import mk from "@shared/legal/mk";
import sq from "@shared/legal/sq";
import en from "@shared/legal/en";

const CONTENT: Record<string, LegalContent> = { mk, sq, en };

const LINK_PATTERN = /(info@carmarket365\.com|carmarket365\.com\/delete-account|www\.[a-z0-9-]+\.[a-z]{2,})/g;

/** Turn the e-mail address, the delete-account page and authority websites into links. */
function linkify(text: string): ReactNode[] {
  return text.split(LINK_PATTERN).map((part, i) => {
    if (i % 2 === 0) return <Fragment key={i}>{part}</Fragment>;
    if (part.includes("@")) return <a key={i} href={`mailto:${part}`} className="text-primary underline">{part}</a>;
    if (part.endsWith("/delete-account")) return <Link key={i} to="/delete-account" className="text-primary underline">{part}</Link>;
    return <a key={i} href={`https://${part}`} target="_blank" rel="noopener noreferrer" className="text-primary underline">{part}</a>;
  });
}

function Section({ section }: { section: LegalSection }) {
  return (
    <section className="space-y-3">
      <h2 className="text-xl font-semibold text-foreground">{section.title}</h2>
      {section.paragraphs?.map((p, i) => (
        <p key={i} className="text-foreground/80 leading-relaxed">{linkify(p)}</p>
      ))}
      {section.items && (
        <ul className="list-disc pl-6 space-y-2 text-foreground/80 leading-relaxed">
          {section.items.map((item, i) => <li key={i}>{linkify(item)}</li>)}
        </ul>
      )}
      {section.table && (
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-zinc-200 rounded-lg">
            <thead className="bg-zinc-50">
              <tr>
                {section.table.head.map((h) => (
                  <th key={h} scope="col" className="text-left font-semibold p-3 border-b border-zinc-200">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {section.table.rows.map((row, r) => (
                <tr key={r} className="border-b border-zinc-100 last:border-0 align-top">
                  {row.map((cell, c) => (
                    <td key={c} className={`p-3 text-foreground/80 ${c === 0 ? "font-medium text-foreground break-all" : ""}`}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {section.after?.map((p, i) => (
        <p key={i} className="text-foreground/80 leading-relaxed">{linkify(p)}</p>
      ))}
    </section>
  );
}

interface LegalDocumentProps {
  doc: LegalDocKey;
  seoTitle: string;
  canonical: string;
}

export function LegalDocument({ doc, seoTitle, canonical }: LegalDocumentProps) {
  const { currentLanguage } = useTranslation();
  const content = CONTENT[currentLanguage] ?? CONTENT.mk;
  const page = content[doc];

  return (
    <div className="min-h-screen bg-muted/30">
      <SEO title={seoTitle} canonical={canonical} />
      <div className="bg-gradient-to-br from-primary/10 to-blue-600/10 py-16">
        <div className="container mx-auto px-4">
          <div className="flex justify-center mb-6">
            <Button asChild variant="ghost" className="bg-white/60 text-foreground hover:bg-white rounded-full px-6 py-2">
              <Link to="/">
                <ArrowLeft className="h-4 w-4 mr-2" aria-hidden="true" />
                {content.backToHome}
              </Link>
            </Button>
          </div>
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">{page.title}</h1>
            <p className="text-lg text-foreground/80 mb-3">{page.subtitle}</p>
            <p className="text-sm text-foreground/70">
              {content.lastUpdatedLabel}: <time>{content.lastUpdated}</time>
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <article className="max-w-3xl mx-auto bg-white border border-zinc-100 rounded-2xl p-6 md:p-10 space-y-10">
          {page.sections.map((section) => <Section key={section.title} section={section} />)}
        </article>

        <div className="max-w-3xl mx-auto mt-8 text-center bg-white border border-zinc-100 rounded-2xl p-6">
          <h2 className="font-semibold text-foreground mb-2">{content.questionsTitle}</h2>
          <p className="text-sm text-foreground/80 mb-4">{linkify(content.questionsText)}</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button asChild>
              <Link to="/contact">{content.contactButton}</Link>
            </Button>
            {doc === "cookies" && (
              <Button variant="outline" onClick={openCookieSettings}>{content.cookieSettingsButton}</Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
