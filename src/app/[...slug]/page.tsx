import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ShoppingCart, Tag, ExternalLink, Play, Download, ArrowRight, FileText } from "lucide-react";
import { getProjectBySlug } from "@/lib/api/projects";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { PriceDisplay } from "@/components/projects/PriceDisplay";
import { createProjectMetadata } from "@/lib/seo/metadata";
import { generateProductSchema } from "@/lib/seo/jsonld";
import { cleanTechName, encodeS3Url } from "@/lib/utils";
import type { ProjectImage } from "@/lib/types/project";


interface SlugPageProps {
  params: Promise<{ slug: string[] }>;
}

export async function generateMetadata({ params }: SlugPageProps): Promise<Metadata> {
  const { slug } = await params;
  const urlAlias = `/${slug.join("/")}`;
  // Use last segment for slug-index lookup (same as the page handler)
  const shortSlug = slug[slug.length - 1];
  try {
    const project = await getProjectBySlug(shortSlug);
    return createProjectMetadata(
      project.metaTags,
      urlAlias,
      encodeS3Url(project.images?.[0]?.s3Url) ?? undefined
    );
  } catch {
    return { title: "Project Not Found" };
  }
}

export default async function ProjectDetailPage({ params }: SlugPageProps) {
  const { slug } = await params;

  // The slug-index GSI is keyed on the short slug (last path segment),
  // not the full urlAlias. Extract the last segment for the lookup.
  // e.g. ['php-projects-major-project', 'e-commerce-portal'] → 'e-commerce-portal'
  const shortSlug = slug[slug.length - 1];

  let project;
  try {
    project = await getProjectBySlug(shortSlug);
  } catch {
    notFound();
  }

  const hasDiscount = project.discountedPrice > 0 && project.discountedPrice < project.price;
  const productSchema = generateProductSchema(project);

  const breadcrumbs = [
    { label: "Projects", href: "/projects" },
    ...(project.frontend ? [{ label: project.frontend, href: `/frontend/${encodeURIComponent(project.frontend)}` }] : []),
    { label: project.title },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />

      <div className="min-h-screen pt-20">
        {/* Breadcrumbs Bar */}
        <div className="border-b border-slate-200 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
            <Breadcrumbs items={breadcrumbs} />
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* LEFT COLUMN */}
            <div className="lg:col-span-2 space-y-8">
              {/* Title */}
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 leading-tight mb-3">
                  {project.title}
                </h1>
                <div className="flex flex-wrap gap-2">
                  {project.frontend && (
                    <Link href={`/frontend/${encodeURIComponent(project.frontend)}`}>
                      <span className="inline-flex items-center gap-1 text-xs font-medium px-3 py-1 rounded-full bg-sky-50 text-sky-700 border border-sky-200 hover:bg-sky-100 transition-colors">
                        <Tag size={10} /> {project.frontend}
                      </span>
                    </Link>
                  )}
                  {project.database && (
                    <Link href={`/database/${encodeURIComponent(project.database)}`}>
                      <span className="inline-flex items-center gap-1 text-xs font-medium px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100 transition-colors">
                        <Tag size={10} /> {project.database}
                      </span>
                    </Link>
                  )}
                  {project.projectType && (
                    <span className="inline-flex items-center text-xs font-medium px-3 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-200">
                      {project.projectType}
                    </span>
                  )}
                </div>
              </div>

              {/* Media Section: Show video if available, else show images */}
              {project.youtubeVideoId ? (
                <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
                  <div className="bg-white px-4 py-3 border-b border-slate-200 flex items-center gap-2">
                    <Play size={16} className="text-red-500" />
                    <span className="text-sm font-medium text-slate-900">Project Demo Video</span>
                  </div>
                  <div className="relative aspect-video bg-slate-100">
                    <iframe
                      src={`https://www.youtube.com/embed/${project.youtubeVideoId}`}
                      title={`${project.title} Demo`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="absolute inset-0 w-full h-full"
                    />
                  </div>
                </div>
              ) : project.images && project.images.length > 0 && (
                <div className="rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-sm">
                  <div className="relative aspect-[16/9]">
                    <Image
                      src={encodeS3Url(project.images[0].s3Url) as string}
                      alt={project.title}
                      fill
                      className="object-cover"
                      priority
                      sizes="(max-width: 1024px) 100vw, 66vw"
                    />
                  </div>
                  {/* Thumbnail gallery */}
                  {project.images.length > 1 && (
                    <div className="flex gap-2 p-3 overflow-x-auto bg-slate-50">
                      {project.images.map((img: ProjectImage, idx: number) => (
                        <div key={idx} className="relative w-20 h-14 flex-shrink-0 rounded-lg overflow-hidden border border-slate-200">
                          <Image src={encodeS3Url(img.s3Url) as string} alt={`${project.title} screenshot ${idx + 1}`} fill className="object-cover" sizes="80px" />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Project Description */}
              {project.shortDescription && (
                <div className="p-5 rounded-2xl bg-sky-50 border border-sky-100">
                  <p className="text-slate-700 text-sm leading-relaxed">{project.shortDescription}</p>
                </div>
              )}

              {/* Project Content (HTML) */}
              {project.bodyS3Key && (
                <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm">
                  <div className="px-6 py-4 border-b border-slate-200 flex items-center gap-2">
                    <FileText size={16} className="text-sky-500" />
                    <h2 className="text-base font-semibold text-slate-900">Project Description</h2>
                  </div>
                  <div className="p-6">
                    <ProjectBodyContent bodyS3Key={project.bodyS3Key} />
                  </div>
                </div>
              )}

              {/* Scribd Document */}
              {project.projectContent && project.projectContent.includes("scribd.com") && (
                <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm">
                  <div className="flex items-center gap-2 mb-3">
                    <FileText size={16} className="text-sky-500" />
                    <h3 className="text-sm font-semibold text-slate-900">Project Report</h3>
                  </div>
                  <a
                    href={project.projectContent}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sky-600 hover:text-sky-700 text-sm font-medium"
                  >
                    View Project Report on Scribd <ExternalLink size={14} />
                  </a>
                </div>
              )}

              {/* Tags */}
              {project.tags && project.tags.length > 0 && (
                <div>
                  <h3 className="text-sm font-semibold text-slate-500 mb-3 uppercase tracking-wider">Tags</h3>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <Link
                        key={tag}
                        href={`/tag/${encodeURIComponent(tag)}`}
                        className="text-xs px-3 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-slate-600 hover:text-sky-700 hover:bg-sky-50 hover:border-sky-200 transition-colors"
                      >
                        #{tag}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* RIGHT SIDEBAR — Sticky Purchase Card */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-4">
                {/* Purchase Card */}
                <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-xl">
                  {/* Price Header */}
                  <div className="p-6 border-b border-slate-100 bg-slate-50">
                    <PriceDisplay
                      price={project.price}
                      discountedPrice={project.discountedPrice}
                      size="lg"
                      showSavings
                    />
                    {hasDiscount && (
                      <p className="text-xs text-slate-400 mt-2">
                        Original price: ₹{project.price.toLocaleString("en-IN")}
                      </p>
                    )}
                  </div>

                  {/* Buy Button */}
                  <div className="p-6 space-y-3">
                    <button className="w-full flex items-center justify-center gap-2 py-4 bg-gradient-to-r from-sky-500 to-cyan-500 text-white font-bold text-base rounded-xl hover:opacity-90 transition-opacity shadow-lg shadow-sky-500/25 cursor-pointer">
                      <ShoppingCart size={20} />
                      Buy Now — Get Source Code
                    </button>
                    <button className="w-full flex items-center justify-center gap-2 py-3 border border-slate-200 text-slate-600 hover:text-sky-700 hover:bg-sky-50 font-medium text-sm rounded-xl transition-colors cursor-pointer">
                      <Download size={16} />
                      Download Free Report
                    </button>
                    <p className="text-center text-xs text-slate-400 mt-2">
                      ✓ Instant Download &nbsp; ✓ Full Source Code &nbsp; ✓ Documentation
                    </p>
                  </div>
                </div>

                {/* Project Metadata */}
                <div className="rounded-2xl bg-white border border-slate-200 p-5 space-y-4 shadow-sm">
                  <h3 className="text-sm font-semibold text-slate-900">Project Details</h3>
                  <MetaRow label="Frontend" value={project.frontend} href={`/frontend/${encodeURIComponent(project.frontend)}`} />
                  <MetaRow label="Database" value={project.database} href={`/database/${encodeURIComponent(project.database)}`} />
                  <MetaRow label="Project Type" value={project.projectType} />
                  {project.tags?.slice(0, 3).map((tag) => (
                    <MetaRow key={tag} label="Tag" value={tag} href={`/tag/${encodeURIComponent(tag)}`} />
                  ))}
                </div>

                {/* Tech Stack Visual */}
                <div className="rounded-2xl bg-gradient-to-br from-sky-50 to-cyan-50 border border-sky-200 p-5">
                  <p className="text-xs font-semibold text-sky-700 uppercase tracking-wider mb-3">Tech Stack</p>
                  <div className="space-y-2">
                    {project.frontend && (
                      <div className="flex items-center gap-2 text-sm text-slate-700">
                        <div className="w-2 h-2 rounded-full bg-sky-500" />
                        {cleanTechName(project.frontend)}
                      </div>
                    )}
                    {project.database && (
                      <div className="flex items-center gap-2 text-sm text-slate-700">
                        <div className="w-2 h-2 rounded-full bg-emerald-500" />
                        {cleanTechName(project.database)}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

async function ProjectBodyContent({ bodyS3Key }: { bodyS3Key: string }) {
  const S3_URL = process.env.NEXT_PUBLIC_S3_BUCKET_URL || "https://freeprojectz-web-content.s3.amazonaws.com";
  let html = "";
  let errorState: "none" | "unavailable" | "empty" | "error" = "none";
  try {
    const res = await fetch(`${S3_URL}/${bodyS3Key}`, { next: { revalidate: 86400 } });
    if (!res.ok) {
      errorState = "unavailable";
    } else {
      html = await res.text();
      if (!html.trim()) {
        errorState = "empty";
      }
    }
  } catch {
    errorState = "error";
  }

  if (errorState === "unavailable") {
    return <p className="text-slate-500 text-sm">Content unavailable.</p>;
  }
  if (errorState === "empty") {
    return <p className="text-slate-500 text-sm">No description available.</p>;
  }
  if (errorState === "error") {
    return <p className="text-slate-500 text-sm">Content temporarily unavailable.</p>;
  }
  return <div className="project-content" dangerouslySetInnerHTML={{ __html: html }} />;
}

function MetaRow({ label, value, href }: { label: string; value: string; href?: string }) {
  return (
    <div className="flex items-start justify-between gap-2 py-2 border-b border-slate-100 last:border-0">
      <span className="text-xs text-slate-400 flex-shrink-0">{label}</span>
      {href ? (
        <Link href={href} className="text-xs text-sky-600 hover:text-sky-700 transition-colors text-right flex items-center gap-1">
          {value} <ArrowRight size={10} />
        </Link>
      ) : (
        <span className="text-xs text-slate-700 text-right">{value}</span>
      )}
    </div>
  );
}
