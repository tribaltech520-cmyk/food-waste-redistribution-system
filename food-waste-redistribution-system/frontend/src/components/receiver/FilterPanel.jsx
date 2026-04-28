function FilterPanel({ filters, onChange }) {
  return (
    <div className="glass-panel rounded-4xl p-6 shadow-soft">
      <div className="mb-5">
        <h3 className="font-display text-xl font-semibold text-white">Smart filters</h3>
        <p className="mt-1 text-sm text-white/70">
          Narrow nearby food by travel range and serving size.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="space-y-2">
          <span className="text-sm text-white/75">Max distance</span>
          <select
            value={filters.maxDistance}
            onChange={(event) => onChange("maxDistance", event.target.value)}
            className="w-full rounded-2xl border border-white/10 bg-[#241944] px-4 py-3 text-white outline-none"
          >
            <option value="5">Within 5 km</option>
            <option value="10">Within 10 km</option>
            <option value="15">Within 15 km</option>
            <option value="25">Within 25 km</option>
          </select>
        </label>
        <label className="space-y-2">
          <span className="text-sm text-white/75">Minimum quantity</span>
          <select
            value={filters.minQuantity}
            onChange={(event) => onChange("minQuantity", event.target.value)}
            className="w-full rounded-2xl border border-white/10 bg-[#241944] px-4 py-3 text-white outline-none"
          >
            <option value="1">1+ servings</option>
            <option value="10">10+ servings</option>
            <option value="20">20+ servings</option>
            <option value="40">40+ servings</option>
          </select>
        </label>
      </div>
    </div>
  );
}

export default FilterPanel;
