import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, type Crumb } from "@/lib/seo";

/** Visible breadcrumb trail + BreadcrumbList JSON-LD. */
export function Breadcrumbs({
  crumbs,
  tone = "light",
  className = "",
  visible = true,
}: {
  crumbs: Crumb[];
  tone?: "light" | "dark";
  className?: string;
  visible?: boolean;
}) {
  const all: Crumb[] = [{ name: "Home", path: "/" }, ...crumbs];
  const link = tone === "dark" ? "text-white/70 hover:text-white" : "text-[#475569] hover:text-[#2546F0]";
  const current = tone === "dark" ? "text-white" : "text-[#0F172A]";
  const sep = tone === "dark" ? "text-white/40" : "text-[#94A3B8]";

  if (!visible) return <JsonLd data={breadcrumbSchema(all)} />;

  return (
    <>
      <JsonLd data={breadcrumbSchema(all)} />
      <nav aria-label="Breadcrumb" className={className}>
        <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium sm:text-sm">
          {all.map((c, i) => {
            const last = i === all.length - 1;
            return (
              <li key={c.path} className="inline-flex items-center gap-1.5">
                {last ? (
                  <span aria-current="page" className={`max-w-[16rem] truncate font-semibold ${current}`}>
                    {c.name}
                  </span>
                ) : (
                  <>
                    <Link href={c.path} className={`transition ${link}`}>
                      {c.name}
                    </Link>
                    <ChevronRight className={`h-3.5 w-3.5 ${sep}`} aria-hidden="true" />
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
