import { useState, useEffect } from "react";
import { FaChartPie } from "react-icons/fa6";
import EmptyCard from "../../components/dashboard_components/EmptyCard";
import Button from "../../components/Button";
import { useAuth } from "../../context/AuthContext";
import { addDoc, collection } from "firebase/firestore";
import { db } from "../../lib/firebase";
import { deleteBudget, getBudgets } from "../../services/budgerService";
import type { Budget } from "../../types/Types";
import ProgressBar from "../../components/ProgressBar";

const BudgetPlanner = () => {
  const [showForm, setShowForm] = useState(false);
  const { user } = useAuth();
  const [budgets, setBudgets] = useState<Budget[]>([]);
  const [loading, setLoading] = useState(true);

  const initialValue = { name: "", limit: "" };
  const [form, setForm] = useState(initialValue);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  //add budgets
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!user) return;
    try {
      await addDoc(collection(db, "budgets"), {
        userId: user.uid,
        name: form.name.trim(),
        limit: Number(form.limit),
      });
      setShowForm(false);
      setForm(initialValue);
    } catch (err) {
      console.log(err);
    }
  };

  //get budgets
  useEffect(() => {
    if (!user) return;
    const unsubscribe = getBudgets(user.uid, (data) => {
      setBudgets(data);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user]);

  //delete budget
  const handelDelete = async (id: string) => {
    if (!user) return;
    try {
      deleteBudget(id);
      console.log("Transaction deleted successfully");
    } catch (err) {
      console.log("unable to delete", err);
    }
  };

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
            onSubmit={handleSubmit}
          >
            <label className="flex flex-col gap-1 text-sm text-neutral-700">
              Category name
              <input
                type="text"
                placeholder="e.g. Groceries"
                name="name"
                value={form.name}
                onChange={handleChange}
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
                name="limit"
                value={form.limit}
                onChange={handleChange}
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
      {budgets.length > 0 ? (
        <div className="flex justify-end mb-5">
          <Button
            text="+ Create budget"
            variant="secondary"
            onClick={() => setShowForm(true)}
          />
        </div>
      ) : (
        null
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {loading ? (
          <p>Loading budgets...</p>
        ) : budgets.length > 0 ? (
          budgets.map((budget) => (
            <div
              key={budget.id}
              className="bg-white border border-neutral-200 rounded-2xl p-5"
            >
              {/* Budget name and limit */}
              <div className="flex justify-between items-center mb-4">
                <h2 className="font-semibold text-lg text-[#003B1B]">
                  {budget.name}
                </h2>

                <span className="text-sm text-neutral-500">0%</span>
              </div>

              {/* Budget amount */}
              <p className="text-sm text-neutral-600 mb-3">
                $0.00 spent of ${budget.limit.toFixed(2)}
              </p>

              {/* Progress bar */}
              <ProgressBar
                value={0}
                max={budget.limit}
                label={`${budget.name} budget progress`}
                className="mb-3"
              />

              {/* Amount left */}
              <div className="flex justify-between items-center">
                <p className="text-sm text-neutral-600">
                  <span className="font-semibold text-[#003B1B]">
                    ${budget.limit.toFixed(2)}
                  </span>{" "}
                  left
                </p>
                <Button
                  text="Delete"
                  className="border-none text-red-600"
                  onClick={() => handelDelete(budget.id)}
                />
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full">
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
        )}
      </div>
    </div>
  );
};

export default BudgetPlanner;
