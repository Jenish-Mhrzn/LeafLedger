import { useState } from "react";
import { FaArrowTrendUp } from "react-icons/fa6";
import EmptyCard from "../../components/dashboard_components/EmptyCard";
import Button from "../../components/Button";

const Cashflow = () => {
  const [showForm, setShowForm] = useState(false);

  const initialValue = { name: "", amount: "" };
  const [form, setForm] = useState(initialValue);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setShowForm(false);
    setForm(initialValue);
  };

  return (
    <div className="p-10 ">
      {showForm && (
        <div className="bg-white border border-neutral-300 rounded-2xl p-6 mb-6">
          <h2 className="text-xl font-semibold mb-1">Create saving pot</h2>
          <p className="text-neutral-600 mb-4">
            Set a goal and track progress over time. (Saving will be connected
            later.)
          </p>
          <form
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
            onSubmit={handleSubmit}
          >
            <label className="flex flex-col gap-1 text-sm text-neutral-700">
              Pot name
              <input
                type="text"
                placeholder="e.g. Emergency fund"
                name="name"
                value={form.name}
                onChange={handleChange}
                className="border border-neutral-400 rounded-xl p-2 outline-none"
              />
            </label>
            <label className="flex flex-col gap-1 text-sm text-neutral-700">
              Target amount
              <input
                type="number"
                min="0"
                step="0.01"
                placeholder="0.00"
                name="amount"
                value={form.amount}
                onChange={handleChange}
                className="border border-neutral-400 rounded-xl p-2 outline-none"
              />
            </label>
            <div className="md:col-span-2 flex gap-3">
              <Button type="submit" text="Save pot" variant="secondary" />
              <Button
                type="button"
                text="Cancel"
                variant="primary"
                onClick={() => setShowForm(false)}
              />
            </div>
          </form>
        </div>
      )}
      <div className="w-full ">
        <EmptyCard
          icon={<FaArrowTrendUp />}
          title="Create your first saving pot"
          text="Set a target for an emergency fund, upcoming trip, or big purchase and add or withdraw money anytime."
          buttons={[
            {
              text: "Create saving pot",
              variant: "secondary",
              onClick: () => setShowForm(true),
            },
          ]}
        />
      </div>
    </div>
  );
};

export default Cashflow;
