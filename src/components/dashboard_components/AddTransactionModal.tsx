import { useState } from "react";
import Button from "../Button";

export type Transaction = {
  id: string;
  type: "income" | "expense";
  amount: number;
  category: string;
  date: string;
  note: string;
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
  note: "",
};


const AddTransactionModal = ({ open, onClose, onSave }: AddTransactionModalProps) => {
  const [form, setForm] = useState(initialForm);


  if (!open) return null;

  const closeAndReset = () => {
    setForm(initialForm);
    onClose();
  };

  // const handleChange = () => {
    
  // }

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
            <p className="text-neutral-600">
              Log an income or expense entry. (Saving will be connected later.)
            </p>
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
          onSubmit={(e) => {
            e.preventDefault();
            onSave({
              type: form.type,
              amount: Number(form.amount) || 0,
              category: form.category.trim() || "Uncategorized",
              date: form.date,
              note: form.note.trim(),
            });
            setForm(initialForm);
          }}
        >
          <label className="flex flex-col gap-1 text-sm text-neutral-700">
            Type
            <select
              className="border border-neutral-400 rounded-xl p-2 outline-none bg-white"
              value={form.type}
              onChange={(e) =>
                setForm((f) => ({ ...f, type: e.target.value as "income" | "expense" }))
              }
            >
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>
          </label>
          <label className="flex flex-col gap-1 text-sm text-neutral-700">
            Amount
            <input
              type="number"
              min="0"
              step="0.01"
              placeholder="0.00"
              className="border border-neutral-400 rounded-xl p-2 outline-none"
              value={form.amount}
              onChange={(e) => setForm((f) => ({ ...f, amount: e.target.value }))}
              required
            />
          </label>
          <label className="flex flex-col gap-1 text-sm text-neutral-700">
            Category
            <input
              type="text"
              placeholder="e.g. Groceries"
              className="border border-neutral-400 rounded-xl p-2 outline-none"
              value={form.category}
              onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
            />
          </label>
          <label className="flex flex-col gap-1 text-sm text-neutral-700">
            Date
            <input
              type="date"
              className="border border-neutral-400 rounded-xl p-2 outline-none"
              value={form.date}
              onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
            />
          </label>
          <label className="flex flex-col gap-1 text-sm text-neutral-700 md:col-span-2">
            Note
            <input
              type="text"
              placeholder="Optional note"
              className="border border-neutral-400 rounded-xl p-2 outline-none"
              value={form.note}
              onChange={(e) => setForm((f) => ({ ...f, note: e.target.value }))}
            />
          </label>
          <div className="md:col-span-2 flex gap-3">
            <Button type="submit" text="Save transaction" variant="secondary" />
            <Button type="button" text="Cancel" variant="primary" onClick={closeAndReset} />
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddTransactionModal;
