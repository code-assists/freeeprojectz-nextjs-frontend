import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import { generateBreadcrumbSchema } from "@/lib/seo/jsonld";
import { SITE_URL } from "@/lib/constants";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  const all = [{ label: "Home", href: "/" }, ...items];
  const schemaItems = all.map((i) => ({
    name: i.label,
    url: i.href ? `${SITE_URL}${i.href}` : SITE_URL,
  }));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(generateBreadcrumbSchema(schemaItems)) }}
      />
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm text-slate-500 flex-wrap">
        {all.map((item, idx) => {
          const isLast = idx === all.length - 1;
          return (
            <span key={idx} className="flex items-center gap-1.5">
              {idx === 0 && <Home size={13} className="text-slate-400" />}
              {item.href && !isLast ? (
                <Link href={item.href} className="hover:text-sky-600 transition-colors">
                  {item.label}
                </Link>
              ) : (
                <span className={isLast ? "text-slate-800 font-medium" : ""}>{item.label}</span>
              )}
              {!isLast && <ChevronRight size={12} className="text-slate-400 flex-shrink-0" />}
            </span>
          );
        })}
      </nav>
    </>
  );
}
