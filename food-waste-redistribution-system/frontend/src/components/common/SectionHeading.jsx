function SectionHeading({ badge, title, description, actions }) {
  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
      <div className="space-y-2">
        {badge ? (
          <span className="inline-flex rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-white/70">
            {badge}
          </span>
        ) : null}
        <div>
          <h2 className="font-display text-2xl font-semibold text-white md:text-3xl">{title}</h2>
          {description ? <p className="mt-2 max-w-2xl text-sm text-white/70">{description}</p> : null}
        </div>
      </div>
      {actions ? <div>{actions}</div> : null}
    </div>
  );
}

export default SectionHeading;
