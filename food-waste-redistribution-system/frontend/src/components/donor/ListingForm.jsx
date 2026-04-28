import { motion } from "framer-motion";
import { useState } from "react";
import { locationMap, locationPresets } from "../../data/locationPresets.js";

const initialForm = {
  foodName: "",
  quantity: 20,
  category: "Fresh Meals",
  locationId: "indiranagar",
  expiryTime: "",
  notes: "",
};

function ListingForm({ onSubmit, loading }) {
  const [form, setForm] = useState(initialForm);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    await onSubmit({
      foodName: form.foodName,
      quantity: Number(form.quantity),
      category: form.category,
      location: locationMap[form.locationId],
      expiryTime: new Date(form.expiryTime).toISOString(),
      notes: form.notes,
    });

    setForm(initialForm);
  };

  return (
    <motion.form
      whileHover={{ y: -2 }}
      onSubmit={handleSubmit}
      className="glass-panel rounded-4xl p-6 shadow-soft"
    >
      <div className="mb-5">
        <h3 className="font-display text-xl font-semibold text-white">Add a rescue-ready listing</h3>
        <p className="mt-1 text-sm text-white/70">
          Publish extra meals in under a minute and alert nearby receivers instantly.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="space-y-2">
          <span className="text-sm text-white/75">Food name</span>
          <input
            required
            name="foodName"
            value={form.foodName}
            onChange={handleChange}
            placeholder="Paneer wraps, rice bowls, salad kits..."
            className="w-full rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-white outline-none transition focus:border-lagoon/70 focus:bg-white/10"
          />
        </label>
        <label className="space-y-2">
          <span className="text-sm text-white/75">Quantity (people served)</span>
          <input
            required
            min="1"
            type="number"
            name="quantity"
            value={form.quantity}
            onChange={handleChange}
            className="w-full rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-white outline-none transition focus:border-mint/70 focus:bg-white/10"
          />
        </label>
        <label className="space-y-2">
          <span className="text-sm text-white/75">Category</span>
          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            className="w-full rounded-2xl border border-white/10 bg-[#241944] px-4 py-3 text-white outline-none transition focus:border-plum/70"
          >
            <option>Fresh Meals</option>
            <option>Bakery & Snacks</option>
            <option>Produce</option>
            <option>Desserts</option>
          </select>
        </label>
        <label className="space-y-2">
          <span className="text-sm text-white/75">Pickup location</span>
          <select
            name="locationId"
            value={form.locationId}
            onChange={handleChange}
            className="w-full rounded-2xl border border-white/10 bg-[#241944] px-4 py-3 text-white outline-none transition focus:border-apricot/70"
          >
            {locationPresets.map((location) => (
              <option key={location.id} value={location.id}>
                {location.label}
              </option>
            ))}
          </select>
        </label>
        <label className="space-y-2">
          <span className="text-sm text-white/75">Expiry time</span>
          <input
            required
            type="datetime-local"
            name="expiryTime"
            value={form.expiryTime}
            onChange={handleChange}
            className="w-full rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-white outline-none transition focus:border-lagoon/70 focus:bg-white/10"
          />
        </label>
        <label className="space-y-2 md:col-span-2">
          <span className="text-sm text-white/75">Handling notes</span>
          <textarea
            rows="3"
            name="notes"
            value={form.notes}
            onChange={handleChange}
            placeholder="Packaging, allergen info, pickup instructions..."
            className="w-full rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-white outline-none transition focus:border-blush/70 focus:bg-white/10"
          />
        </label>
      </div>
      <button
        type="submit"
        disabled={loading}
        className="mt-5 inline-flex w-full items-center justify-center rounded-2xl bg-gradient-to-r from-blush via-apricot to-mint px-5 py-3 font-semibold text-ink transition hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? "Publishing..." : "Publish Listing"}
      </button>
    </motion.form>
  );
}

export default ListingForm;
