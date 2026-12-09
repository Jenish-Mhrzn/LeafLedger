import { useState } from "react";
import { FaChartPie } from "react-icons/fa6";
import EmptyCard from "../../components/dashboard_components/EmptyCard";
import Button from "../../components/Button";

const BudgetPlanner = () => {
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="p-10 ">
      {showForm && (
        <div className="bg-white border border-neutral-300 rounded-2xl p-6 mb-6">
          <h2 className="text-xl font-semibold mb-1">Create budget category</h2>
          <p className="text-neutral-600 mb-4">
            Set a monthly limit for a spending category. (Saving will be
            connected later.)
          </p>
          <form
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
            onSubmit={(e) => {
              e.preventDefault();
              setShowForm(false);
            }}
          >
            <label className="flex flex-col gap-1 text-sm text-neutral-700">
              Category name
              <input
                type="text"
                placeholder="e.g. Groceries"
                className="border border-neutral-400 rounded-xl p-2 outline-none"
              />
            </label>
            <label className="flex flex-col gap-1 text-sm text-neutral-700">
              Monthly limit
              <input
                type="number"
                min="0"
                step="0.01"
                placeholder="0.00"
                className="border border-neutral-400 rounded-xl p-2 outline-none"
              />
            </label>
            <div className="md:col-span-2 flex gap-3">
              <Button type="submit" text="Save category" variant="secondary" />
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
          icon={<FaChartPie />}
          title="No budget categories yet"
          text="Create monthly spending envelopes like Groceries, Housing, or Dining to track how much you have left."
          buttons={[
            {
              text: "Create first budget",
              variant: "secondary",
              onClick: () => setShowForm(true),
            },
          ]}
        />
      </div>
    </div>
  );
};

export default BudgetPlanner;
