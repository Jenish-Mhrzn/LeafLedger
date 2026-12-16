import { useState, useEffect } from "react";
import Button from "../Button";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../../lib/firebase";
import { useAuth } from "../../context/AuthContext";
import { getBudgets } from "../../services/budgerService";
import type { Budget } from "../../types/Types";

export type Transaction = {
  id: string;
  type: "income" | "expense";
  amount: number;
  category: string;
  date: string;
  merchant: string;
  description?: string;
};

type AddTransactionModalProps = {
  open: boolean;
  onClose: () => void;
  onSave: (transaction: Omit<Transaction, "id">) => void;
};

const initialForm = {
  type: "expense" as "income" | "expense",
  amount: "",
  category: "",
  date: "",
  merchant: "",
  description: "",
};

type FormErrors = Partial<Record<keyof typeof initialForm, string>>;

const AddTransactionModal = ({
  open,
  onClose,
  onSave,
}: AddTransactionModalProps) => {
  const { user } = useAuth();
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState<FormErrors>({});

  const [budgets, setBudgets] = useState<Budget[]>([]);

  //calling the getBudget
  useEffect(() => {
    if (!user) return;

    const unsubscribe = getBudgets(user.uid, (data) => {
      setBudgets(data);
    });

    return () => unsubscribe();
  }, [user]);

  if (!open) return null;

  const closeAndReset = () => {
    setForm(initialForm);
    setErrors({});
    onClose();
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    setErrors((errs) => ({ ...errs, [name]: undefined }));
  };

  const validate = () => {
    const nextErrors: FormErrors = {};

    if (!form.amount.trim()) {
      nextErrors.amount = "Amount is required";
    } else if (Number(form.amount) <= 0) {
      nextErrors.amount = "Amount must be greater than 0";
    }
    if (!form.category.trim()) nextErrors.category = "Category is required";
    if (!form.date) nextErrors.date = "Date is required";
    if (!form.merchant.trim()) nextErrors.merchant = "Merchant is required";
    if (form.category === "Other" && !form.description.trim()) {
      nextErrors.description = "Please enter a description.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  //handle add transaction
  const handleAddTranscation = async () => {
    if (!user) return;
    try {
      await addDoc(collection(db, "transactions"), {
        userId: user.uid,
        type: form.type,
        amount: Number(form.amount),
        category: form.category.trim(),
        date: form.date,
        merchant: form.merchant.trim(),
        description: form.category === "Other" ? form.description.trim() : "",
      });
    } catch (error) {
      console.error("Error adding transaction:", error);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!user) return;

    // block saving if any field is empty
    if (!validate()) return;

    await handleAddTranscation();
    onSave({
      type: form.type,
      amount: Number(form.amount),
      category: form.category.trim(),
      date: form.date,
      merchant: form.merchant.trim(),
    });
    setForm(initialForm);
    setErrors({});
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Add transaction"
      onClick={closeAndReset}
    >
      <div
        className="w-full max-w-2xl bg-white border border-neutral-300 rounded-2xl p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <h2 className="text-xl font-semibold">Add transaction</h2>
            <p className="text-neutral-600">Log an income or expense entry.</p>
          </div>
          <button
            type="button"
            className="text-neutral-500 hover:text-neutral-700 px-2 py-1"
            onClick={closeAndReset}
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        <form
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
          onSubmit={handleSubmit}
        >
          <label className="flex flex-col gap-1 text-sm text-neutral-700">
            Type
            <select
              name="type"
              className="border border-neutral-400 rounded-xl p-2 outline-none bg-white"
              value={form.type}
              onChange={handleChange}
            >
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>
          </label>
          <label className="flex flex-col gap-1 text-sm text-neutral-700">
            Amount
            <input
              name="amount"
              type="number"
              className={`border rounded-xl p-2 outline-none ${
                errors.amount ? "border-red-500" : "border-neutral-400"
              }`}
              value={form.amount}
              onChange={handleChange}
            />
            {errors.amount && (
              <span className="text-xs text-red-500">{errors.amount}</span>
            )}
          </label>
          <label className="flex flex-col gap-1 text-sm text-neutral-700">
            Category
            <select
              name="category"
              className={`border rounded-xl p-2 outline-none ${
                errors.category ? "border-red-500" : "border-neutral-400"
              }`}
              value={form.category}
              onChange={handleChange}
            >
              <option value="">Select category</option>
              <option value="Other">Salary</option>

              {budgets.map((budget) => (
                <option key={budget.id} value={budget.name}>
                  {budget.name}
                </option>
              ))}
            </select>
            {errors.category && (
              <span className="text-xs text-red-500">{errors.category}</span>
            )}
          </label>
          {form.category === "Other" && (
            <label className="flex flex-col gap-1 text-sm text-neutral-700">
              Description
              <input
                name="description"
                type="text"
                placeholder="e.g. Gaming, Movies, Gifts"
                className="border border-neutral-400 rounded-xl p-2 outline-none"
                value={form.description}
                onChange={handleChange}
              />
            </label>
          )}
          {errors.description && (
            <span className="text-xs text-red-500">{errors.description}</span>
          )}
          <label className="flex flex-col gap-1 text-sm text-neutral-700">
            Date
            <input
              name="date"
              type="date"
              className={`border rounded-xl p-2 outline-none ${
                errors.date ? "border-red-500" : "border-neutral-400"
              }`}
              value={form.date}
              onChange={handleChange}
            />
            {errors.date && (
              <span className="text-xs text-red-500">{errors.date}</span>
            )}
          </label>
          <label className="flex flex-col gap-1 text-sm text-neutral-700 md:col-span-2">
            Merchant/Description
            <input
              name="merchant"
              type="text"
              placeholder="merchant name or description"
              className={`border rounded-xl p-2 outline-none ${
                errors.merchant ? "border-red-500" : "border-neutral-400"
              }`}
              value={form.merchant}
              onChange={handleChange}
            />
            {errors.merchant && (
              <span className="text-xs text-red-500">{errors.merchant}</span>
            )}
          </label>
          <div className="md:col-span-2 flex gap-3">
            <Button type="submit" text="Save transaction" variant="secondary" />
            <Button
              type="button"
              text="Cancel"
              variant="primary"
              onClick={closeAndReset}
            />
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddTransactionModal;
