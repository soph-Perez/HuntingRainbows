// Provides pagination controls to navigate through pages of results, showing up to three page numbers at a time.

"use client";

type Props = {
  page: number; // 1-based
  totalPages: number;
  onChange: (page: number) => void;
};

export default function Pagination({ page, totalPages, onChange }: Props) {
  if (totalPages <= 1) return null;

  const start = Math.max(1, Math.min(page - 1, totalPages - 2));
  const nums = Array.from({ length: Math.min(3, totalPages) }, (_, i) => start + i);
  const showLast = nums[nums.length - 1] < totalPages;

  return (
    <nav aria-label="Pagination" className="flex items-center justify-center gap-1.5 pt-2">
      <button className="pill" disabled={page === 1} onClick={() => onChange(page - 1)}>
        Previous
      </button>
      {nums.map((n) => (
        <button
          key={n}
          className={`pill h-7 w-7 px-0 ${n === page ? "pill-active" : ""}`}
          aria-current={n === page ? "page" : undefined}
          onClick={() => onChange(n)}
        >
          {n}
        </button>
      ))}
      {showLast && (
        <>
          <span className="text-xs text-muted">…</span>
          <button className="pill h-7 w-7 px-0" onClick={() => onChange(totalPages)}>
            {totalPages}
          </button>
        </>
      )}
      <button className="pill" disabled={page === totalPages} onClick={() => onChange(page + 1)}>
        Next
      </button>
    </nav>
  );
}
