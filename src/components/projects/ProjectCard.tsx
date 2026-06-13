import Link from "next/link";
import Image from "next/image";
import { Tag, ShoppingCart, Star } from "lucide-react";
import { cn, formatPrice, cleanTechName, encodeS3Url } from "@/lib/utils";
import type { ProjectListItem } from "@/lib/types/project";

interface ProjectCardProps {
  project: ProjectListItem;
  className?: string;
}

export function ProjectCard({ project, className }: ProjectCardProps) {
  const hasDiscount = project.discountedPrice > 0 && project.discountedPrice < project.price;
  const discountPct = hasDiscount
    ? Math.round(((project.price - project.discountedPrice) / project.price) * 100)
    : 0;

  // Use slug-based URL — the [slug] page will look up by slug and redirect to canonical urlAlias
  const projectUrl = `/p/${project.slug}`;

  return (
    <Link href={projectUrl} className={cn("group block", className)}>
      <article className="relative bg-white border border-slate-200 rounded-2xl overflow-hidden card-hover h-full flex flex-col shadow-sm">
        {/* Discount Badge */}
        {hasDiscount && discountPct > 0 && (
          <div className="absolute top-3 left-3 z-10 bg-amber-500 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-md">
            -{discountPct}% OFF
          </div>
        )}

        {/* Image */}
        <div className="relative aspect-[16/9] bg-gradient-to-br from-sky-50 to-slate-100 overflow-hidden">
          {project.projectImage ? (
            <Image
              src={encodeS3Url(project.projectImage) as string}
              alt={project.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-16 rounded-2xl bg-sky-100 flex items-center justify-center mx-auto mb-2">
                  <ShoppingCart size={28} className="text-sky-500" />
                </div>
                <p className="text-xs text-slate-400">No preview</p>
              </div>
            </div>
          )}
          {/* Gradient overlay on hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>

        {/* Content */}
        <div className="p-4 flex flex-col flex-1 gap-3">
          {/* Technology Badges */}
          <div className="flex flex-wrap gap-1.5">
            {project.frontend && (
              <span className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full bg-sky-50 text-sky-700 border border-sky-200">
                <Tag size={9} />
                {cleanTechName(project.frontend)}
              </span>
            )}
            {project.database && (
              <span className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                <Tag size={9} />
                {cleanTechName(project.database)}
              </span>
            )}
            {project.projectType && (
              <span className="inline-flex items-center text-xs font-medium px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200">
                {project.projectType}
              </span>
            )}
          </div>

          {/* Title */}
          <h3 className="text-slate-900 font-semibold text-sm leading-snug line-clamp-2 group-hover:text-sky-600 transition-colors flex-1">
            {project.title}
          </h3>

          {/* Price */}
          <div className="flex items-end justify-between pt-2 border-t border-slate-100">
            <div className="flex items-baseline gap-2">
              {hasDiscount ? (
                <>
                  <span className="text-lg font-bold text-slate-900">{formatPrice(project.discountedPrice)}</span>
                  <span className="text-xs text-slate-400 line-through">{formatPrice(project.price)}</span>
                </>
              ) : (
                <span className="text-lg font-bold text-slate-900">{formatPrice(project.price)}</span>
              )}
            </div>
            <div className="flex items-center gap-1 text-amber-500">
              <Star size={13} fill="currentColor" />
              <span className="text-xs text-slate-500">4.8</span>
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
}
