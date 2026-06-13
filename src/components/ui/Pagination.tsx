import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationProps {
  currentNextToken?: string;
  history?: string;
  nextPageToken?: string | null;
  baseParams: Record<string, string | undefined>;
  basePath?: string;
}

export function Pagination({
  currentNextToken,
  history,
  nextPageToken,
  baseParams,
  basePath = "/projects",
}: PaginationProps) {
  // Determine if we have a previous page (either we have a history of tokens, or we are currently using a token)
  const hasPrevious = !!currentNextToken;
  const hasNext = !!nextPageToken;

  if (!hasPrevious && !hasNext) {
    return null;
  }

  // Parse history into an array
  const historyArray = history ? history.split(",") : [];

  // ---------------------------------------------------------------------------
  // Build Previous URL
  // ---------------------------------------------------------------------------
  let prevToken = "";
  let prevHistory = "";
  if (historyArray.length > 0) {
    const newHistory = [...historyArray];
    prevToken = newHistory.pop() || "";
    prevHistory = newHistory.join(",");
  }

  const prevParams = new URLSearchParams();
  Object.entries(baseParams).forEach(([k, v]) => {
    if (v && k !== "nextToken" && k !== "history") prevParams.set(k, v);
  });
  if (prevToken) prevParams.set("nextToken", prevToken);
  if (prevHistory) prevParams.set("history", prevHistory);

  // ---------------------------------------------------------------------------
  // Build Next URL
  // ---------------------------------------------------------------------------
  const nextParams = new URLSearchParams();
  Object.entries(baseParams).forEach(([k, v]) => {
    if (v && k !== "nextToken" && k !== "history") nextParams.set(k, v);
  });
  
  if (nextPageToken) {
    nextParams.set("nextToken", nextPageToken);
    const nextHistory = currentNextToken
      ? [...historyArray, currentNextToken].join(",")
      : "";
    if (nextHistory) nextParams.set("history", nextHistory);
  }

  return (
    <div className="mt-12 flex items-center justify-center gap-4">
      {hasPrevious ? (
        <Link
          href={`${basePath}?${prevParams.toString()}`}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-white border border-slate-200 text-slate-700 font-medium rounded-xl hover:bg-slate-50 transition-colors shadow-sm"
        >
          <ChevronLeft size={16} />
          Previous
        </Link>
      ) : (
        <button
          disabled
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-50 border border-slate-100 text-slate-400 font-medium rounded-xl cursor-not-allowed"
        >
          <ChevronLeft size={16} />
          Previous
        </button>
      )}

      {hasNext ? (
        <Link
          href={`${basePath}?${nextParams.toString()}`}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-white border border-slate-200 text-slate-700 font-medium rounded-xl hover:bg-slate-50 transition-colors shadow-sm"
        >
          Next
          <ChevronRight size={16} />
        </Link>
      ) : (
        <button
          disabled
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-50 border border-slate-100 text-slate-400 font-medium rounded-xl cursor-not-allowed"
        >
          Next
          <ChevronRight size={16} />
        </button>
      )}
    </div>
  );
}
