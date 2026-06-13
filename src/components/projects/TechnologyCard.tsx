import Link from "next/link";
import { cleanTechName } from "@/lib/utils";

interface TechnologyCardProps {
  name: string;
  slug: string;
  type: "frontend" | "database";
  color: string;
  count?: number;
}

const TECH_ICONS: Record<string, string> = {
  php: "🐘",
  java: "☕",
  python: "🐍",
  spring: "🌿",
  react: "⚛️",
  angular: "🅰️",
  nodejs: "🟢",
  dotnet: "💜",
  mysql: "🐬",
  mongodb: "🍃",
  oracle: "🔴",
  postgresql: "🐘",
  sqlserver: "🔷",
};

export function TechnologyCard({ name, slug, type, color, count }: TechnologyCardProps) {
  const href = `/${type}/${encodeURIComponent(slug)}`;
  const cleanName = cleanTechName(name);
  const iconKey = cleanName.toLowerCase().replace(/[^a-z]/g, "").replace("nodejs", "nodejs");
  const emoji = TECH_ICONS[iconKey] || "💻";

  return (
    <Link href={href} className="group block">
      <div
        className="relative rounded-2xl p-5 border border-slate-200 bg-white overflow-hidden card-hover cursor-pointer shadow-sm"
        style={{ "--tech-color": color } as React.CSSProperties}
      >
        {/* Background glow on hover */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-8 transition-opacity duration-300 rounded-2xl"
          style={{ background: `radial-gradient(circle at center, ${color}, transparent 70%)` }}
        />

        <div className="relative z-10 flex flex-col items-center text-center gap-3">
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shadow-sm transition-transform group-hover:scale-110 duration-300"
            style={{ background: `${color}15`, border: `1px solid ${color}25` }}
          >
            {emoji}
          </div>
          <div>
            <h3 className="text-slate-900 font-semibold text-sm leading-tight">{cleanName}</h3>
            {count !== undefined && (
              <p className="text-xs text-slate-500 mt-0.5">{count}+ projects</p>
            )}
          </div>
          <div
            className="text-xs font-medium px-3 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-1 group-hover:translate-y-0"
            style={{ background: `${color}12`, color }}
          >
            View Projects →
          </div>
        </div>
      </div>
    </Link>
  );
}
