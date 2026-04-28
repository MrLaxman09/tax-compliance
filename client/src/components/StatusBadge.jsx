const statusClassNames = {
  Pending: "border-amber-200 bg-amber-50 text-amber-800",
  "In Process": "border-sky-200 bg-sky-50 text-sky-800",
  Filed: "border-emerald-200 bg-emerald-50 text-emerald-800",
};

export default function StatusBadge({ status }) {
  return (
    <span
      className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${statusClassNames[status] || "border-slate-200 bg-slate-50 text-slate-700"}`}
    >
      {status}
    </span>
  );
}
