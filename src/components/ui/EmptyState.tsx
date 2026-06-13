import { FolderOpen } from "lucide-react";
import Link from "next/link";

interface EmptyStateProps {
  title: string;
  description: string;
  action?: { label: string; href: string };
}

export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="w-20 h-20 rounded-3xl bg-sky-50 border border-sky-200 flex items-center justify-center mb-5">
        <FolderOpen size={36} className="text-sky-500" />
      </div>
      <h3 className="text-xl font-bold text-slate-900 mb-2">{title}</h3>
      <p className="text-slate-500 max-w-sm mb-6 text-sm leading-relaxed">{description}</p>
      {action && (
        <Link
          href={action.href}
          className="px-6 py-2.5 bg-gradient-to-r from-sky-500 to-cyan-500 text-white text-sm font-semibold rounded-xl hover:opacity-90 transition-opacity shadow-md shadow-sky-500/20"
        >
          {action.label}
        </Link>
      )}
    </div>
  );
}
