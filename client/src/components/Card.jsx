export default function Card({
  title,
  value,
  helper,
  tone = "teal",
}) {
  const toneClasses = {
    teal: "border-teal-200 bg-white text-teal-700",
    amber: "border-amber-200 bg-white text-amber-700",
    slate: "border-slate-200 bg-white text-slate-700",
    orange: "border-orange-200 bg-white text-orange-700",
    emerald: "border-emerald-200 bg-white text-emerald-700",
  };

  return (
    <div className={`rounded-2xl border p-5 shadow-sm ${toneClasses[tone] || toneClasses.teal}`}>
      <p className="text-sm font-medium uppercase tracking-[0.18em] text-slate-500">
        {title}
      </p>
      <p className="mt-4 text-3xl font-semibold text-slate-900">{value}</p>
      {helper ? <p className="mt-2 text-sm text-slate-500">{helper}</p> : null}
    </div>
  );
}
