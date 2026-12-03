type Status = "Live" | "In Development" | "Coming Soon";

const styles: Record<Status, string> = {
  Live: "bg-emerald-100 text-emerald-800 border-emerald-200",
  "In Development": "bg-amber-100 text-amber-800 border-amber-200",
  "Coming Soon": "bg-black/5 text-ricdon-slate border-black/10",
};

export function StatusBadge({ status }: { status: Status }) {
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-widest ${styles[status]}`}>
      {status}
    </span>
  );
}

export type { Status };