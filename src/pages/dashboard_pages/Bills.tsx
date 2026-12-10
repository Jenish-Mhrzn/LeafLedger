import { useState } from "react";
import { FaFileInvoiceDollar } from "react-icons/fa6";
import EmptyCard from "../../components/dashboard_components/EmptyCard";
import Button from "../../components/Button";

const Bills = () => {
  const [showForm, setShowForm] = useState(false);

  const initialValues = { name: "", amount: "", date: "" };
  const [form, setForm] = useState(initialValues);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setShowForm(false);
    setForm(initialValues);
  };
  return (
    <div className="p-10 ">
      {showForm && (
        <div className="bg-white border border-neutral-300 rounded-2xl p-6 mb-6">
          <h2 className="text-xl font-semibold mb-1">Add recurring bill</h2>
          <p className="text-neutral-600 mb-4">
            Track a bill so you know what is due each month. (Saving will be
            connected later.)
          </p>
          <form
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
            onSubmit={handleSubmit}
          >
            <label className="flex flex-col gap-1 text-sm text-neutral-700">
              Bill name
              <input
                type="text"
                placeholder="e.g. Rent"
                name="name"
                value={form.name}
                onChange={handleChange}
                className="border border-neutral-400 rounded-xl p-2 outline-none"
              />
            </label>
            <label className="flex flex-col gap-1 text-sm text-neutral-700">
              Amount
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
            <label className="flex flex-col gap-1 text-sm text-neutral-700">
              Due day of month
              <input
                type="number"
                min="1"
                max="31"
                placeholder="1"
                name="date"
                value={form.date}
                onChange={handleChange}
                className="border border-neutral-400 rounded-xl p-2 outline-none"
              />
            </label>
            <div className="md:col-span-2 flex gap-3">
              <Button type="submit" text="Save bill" variant="secondary" />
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
          icon={<FaFileInvoiceDollar />}
          title="No recurring bills tracked"
          text="Add rent, utilities, or subscriptions to see what's paid, due soon, or upcoming each month."
          buttons={[
            {
              text: "Add recurring bill",
              variant: "secondary",
              onClick: () => setShowForm(true),
            },
          ]}
        />
      </div>
    </div>
  );
};

export default Bills;
