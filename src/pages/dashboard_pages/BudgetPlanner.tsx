import { useState, useEffect } from "react";
import { FaChartPie } from "react-icons/fa6";
import EmptyCard from "../../components/dashboard_components/EmptyCard";
import Button from "../../components/Button";
import { useAuth } from "../../context/AuthContext";
import { addDoc, collection, doc, updateDoc } from "firebase/firestore";
import { db } from "../../lib/firebase";
import { deleteBudget, getBudgets } from "../../services/budgerService";
import type { Budget } from "../../types/Types";
import ProgressBar from "../../components/ProgressBar";
import { getTransactions } from "../../services/transactionService";
import type { Transaction } from "../../components/dashboard_components/AddTransactionModal";
import GridCard from "../../components/dashboard_components/GridCard";
import type { DashboardOutletContext } from "../../components/dashboard_components/Layout";
import { useOutletContext } from "react-router-dom";

const BudgetPlanner = () => {
  const { selectedMonth } = useOutletContext<DashboardOutletContext>();
  const [showForm, setShowForm] = useState(false);
  const { user } = useAuth();
  const [budgets, setBudgets] = useState<Budget[]>([]);
  const [loading, setLoading] = useState(true);
  const [transactionData, setTransactionData] = useState<Transaction[]>([]);
  const [expenses, setExpenses] = useState<Transaction[]>([]);
  const [editingBudget, setEditingBudget] = useState<Budget | null>(null);

  const initialValue = { name: "", limit: "" };
  const [form, setForm] = useState(initialValue);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  //handle the calender
  // const filterData=
  //add budgets
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!user) return;

    //to prevent user from creating budgert above available
    const budgetLimit = Number(form.limit);

    const budgetName = form.name;
    const alreadyExisted = budgets.some(
      (budget) =>
        budget.name.trim().toLowerCase() == budgetName &&
        budget.id != editingBudget?.id,
    );
    if (alreadyExisted) {
      alert("A budget with this name already exists. Edit it instead.");
      return;
    }
    if (budgetLimit <= 0) {
      alert("Budget limit must be greater than 0.");
      return;
    }

    const availableForBudget = editingBudget
      ? availableAmount + editingBudget.limit
      : availableAmount;

    if (budgetLimit > availableForBudget) {
      alert("Budget exceeds available balance");
      return;
    }
    if (editingBudget) {
      const spentAmount = getSpentAmount(editingBudget.name);

      if (budgetLimit < spentAmount) {
        alert(
          `Budget cannot be less than the amount already spent (Rs. ${spentAmount}).`,
        );
        return;
      }
    }
    try {
      if (editingBudget) {
        await updateDoc(doc(db, "budgets", editingBudget.id), {
          name: form.name.trim(),
          limit: budgetLimit,
        });
      } else {
        await addDoc(collection(db, "budgets"), {
          userId: user.uid,
          name: form.name.trim(),
          limit: Number(form.limit),
          month: `${selectedMonth.getFullYear()}-${String(selectedMonth.getMonth() + 1).padStart(2, "0")}`,
        });
      }
      setShowForm(false);
      setEditingBudget(null);
      setForm(initialValue);
    } catch (err) {
      console.log(err);
    }
  };

  //get budgets
  useEffect(() => {
    if (!user) return;
    const unsubscribe = getBudgets(user.uid, (data) => {
      const currentMonth = `${selectedMonth.getFullYear()}-${String(
        selectedMonth.getMonth() + 1,
      ).padStart(2, "0")}`;
      const filteredBudgets = data.filter(
        (budget) => budget.month === currentMonth,
      );
      setBudgets(filteredBudgets);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user, selectedMonth]);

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

  //update budget
  const handleEdit = (budget: Budget) => {
    setEditingBudget(budget);
    setForm({
      name: budget.name,
      limit: String(budget.limit),
    });
    setShowForm(true);
  };

  //calling transaction method to get all the income details
  useEffect(() => {
    if (!user) return;
    const unsubscribe = getTransactions(user.uid, (data) => {
      setTransactionData(data);
    });

    return () => unsubscribe();
  }, [user]);

  const totalIncome = transactionData
    .filter((trans) => {
      if (trans.type !== "income" || !trans.date) return false;

      const [year, month] = trans.date.split("-").map(Number);

      return (
        year === selectedMonth.getFullYear() &&
        month - 1 === selectedMonth.getMonth()
      );
    })
    .reduce((total, trans) => total + trans.amount, 0);

  const totalAllocated = budgets.reduce(
    (total, budget) => total + budget.limit,
    0,
  );

  const availableAmount = totalIncome - totalAllocated;

  //for calculating the expenses
  useEffect(() => {
    if (!user) return;
    const unsubscribe = getTransactions(user.uid, (data) => {
      setExpenses(data);
    });

    return () => unsubscribe();
  }, [user]);

  const getSpentAmount = (budgetName: string) => {
    return expenses
      .filter((expense) => {
        if (expense.type !== "expense" || !expense.date) return false;

        const [year, month] = expense.date.split("-").map(Number);

        return (
          expense.category.trim().toLowerCase() ===
            budgetName.trim().toLowerCase() &&
          year === selectedMonth.getFullYear() &&
          month - 1 === selectedMonth.getMonth()
        );
      })
      .reduce((total, expense) => total + expense.amount, 0);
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
                required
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
                required
              />
            </label>
            <div className="md:col-span-2 flex gap-3">
              <Button
                type="submit"
                text={editingBudget ? "Save Change" : "Save Category"}
                variant="secondary"
              />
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
        <div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <GridCard
              title="Total income"
              money={`$${totalIncome.toFixed(2)}`}
              desc="Your total income"
              className="text-green-500"
            />

            <GridCard
              title="Allocated budget"
              money={`$${totalAllocated.toFixed(2)}`}
              desc="Total budget limits"
              className="text-red-500"
            />

            <GridCard
              title="Available to allocate"
              money={`$${availableAmount.toFixed(2)}`}
              desc="Income remaining for budgets"
              className="text-blue-400"
            />
          </div>
          <div className="flex justify-end mb-5">
            <Button
              text="+ Create budget"
              variant="secondary"
              onClick={() => setShowForm(true)}
            />
          </div>
        </div>
      ) : null}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {loading ? (
          <p>Loading budgets...</p>
        ) : budgets.length > 0 ? (
          budgets.map((budget) => {
            const spent = getSpentAmount(budget.name);
            const remaining = budget.limit - spent;
            // const percentage = (spent / budget.limit) * 100;
            return (
              <div
                key={budget.id}
                className="bg-white border border-neutral-200 rounded-2xl p-5 shadow-xl"
              >
                {/* Budget name and limit */}
                <div className="flex justify-between items-center mb-4">
                  <h2 className="font-semibold text-lg text-[#003B1B]">
                    {budget.name}
                  </h2>

                  <span className="text-sm text-neutral-500">
                    {Math.round(
                      Math.min(100, Math.max(0, (spent / budget.limit) * 100)),
                    )}
                    %
                  </span>
                </div>

                {/* Budget amount */}
                <p className="text-sm text-neutral-600 mb-3">
                  ${spent.toFixed(2)} spent of ${budget.limit.toFixed(2)}
                </p>

                {/* Progress bar */}
                <ProgressBar
                  value={spent}
                  max={budget.limit}
                  label={`${budget.name} budget progress`}
                  className="mb-3"
                />

                {/* Amount left */}
                <div className="flex justify-between items-center">
                  <p className="text-sm text-neutral-600">
                    <span className="font-semibold text-[#003B1B]">
                      ${remaining.toFixed(2)}
                    </span>{" "}
                    left
                  </p>
                  <div>
                    <Button
                      text="Edit"
                      variant="primary"
                      onClick={() => handleEdit(budget)}
                      className="border-none "
                    />
                    <Button
                      text="Delete"
                      className="border-none text-red-600"
                      onClick={() => handelDelete(budget.id)}
                    />
                  </div>
                </div>
              </div>
            );
          })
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
