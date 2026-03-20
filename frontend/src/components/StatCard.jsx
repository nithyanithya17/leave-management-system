const StatCard = ({ title, value, accent }) => {
  return (
    <div className="glass-panel group relative overflow-hidden p-5">
      <div className="pointer-events-none absolute -right-10 -top-10 h-24 w-24 rounded-full bg-brand-amber/20 blur-2xl transition duration-300 group-hover:bg-brand-rust/25" />
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-pine/70">{title}</p>
      <p className={`mt-2 text-4xl font-extrabold leading-none ${accent}`}>{value}</p>
      <p className="mt-3 text-xs text-brand-pine/60">Updated from live system data</p>
    </div>
  );
};

export default StatCard;
