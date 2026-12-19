import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import type { Transaction } from "../../components/dashboard_components/AddTransactionModal";
import type { SavingGoal } from "../../types/Types";
import {
  addSavingGoal,
  deleteSavingGoal,
  getSavingGoals,
  updateSavingGoal,
} from "../../services/savingGoalService";
import Button from "../../components/Button";

const NEEDS = ["rent", "housing", "grocer", "food", "utilit", "health", "transport", "bill", "insurance"];
const isNeed = (c = "") => NEEDS.some((k) => c.toLowerCase().includes(k));

const money = (n: number) =>
  `${n < 0 ? "-" : ""}$${Math.abs(n).toLocaleString("en-US", { minimumFractionDigits: 2 })}`;
const short = (n: number) => (n === 0 ? "$0" : `$${(n / 1000).toFixed(1)}k`);

// total amount of a type ("income" | "expense"), with an optional extra filter
const total = (list: Transaction[], type: string, filter = (_t: Transaction) => true) =>
  list.filter((t) => t.type === type && filter(t)).reduce((s, t) => s + t.amount, 0);

const sameMonth = (t: Transaction, d: Date) => {
  const [y, m] = (t.date || "").split("-").map(Number);
  return y === d.getFullYear() && m - 1 === d.getMonth();
};

const Cashflow = () => {
  const { transactions, selectedMonth } = useOutletContext<{
    transactions: Transaction[];
    selectedMonth: Date;
  }>();
  const { user } = useAuth();
  const [goals, setGoals] = useState<SavingGoal[]>([]);

  useEffect(() => {
    if (user) return getSavingGoals(user.uid, setGoals);
  }, [user]);

  // ---- last 6 months ----
  const months = Array.from({ length: 6 }, (_, i) => {
    const d = new Date(selectedMonth.getFullYear(), selectedMonth.getMonth() - (5 - i), 1);
    const list = transactions.filter((t) => sameMonth(t, d));
    return {
      name: d.toLocaleString("en-US", { month: "short" }),
      income: total(list, "income"),
      expenses: total(list, "expense"),
      current: i === 5,
    };
  });
  const biggest = Math.max(...months.flatMap((m) => [m.income, m.expenses]), 1);
  const step = Math.ceil(biggest / 3 / 2500) * 2500; // gridline spacing
  const chartMax = step * 3;
  const avgNet = months.reduce((s, m) => s + m.income - m.expenses, 0) / 6;
  const incomeSum = months.reduce((s, m) => s + m.income, 0);
  const avgRate = incomeSum > 0 ? ((avgNet * 6) / incomeSum) * 100 : 0;

  // ---- selected month ----
  const list = transactions.filter((t) => sameMonth(t, selectedMonth));
  const income = total(list, "income");
  const needs = total(list, "expense", (t) => isNeed(t.category));
  const wants = total(list, "expense", (t) => !isNeed(t.category));
  const net = income - needs - wants;
  const pct = (v: number) => (income > 0 ? Math.round((v / income) * 100) : 0);

  const split = [
    { label: "Total planned income", sub: "Salary + freelance", value: income, color: "text-teal-700" },
    { label: `Essential needs (${pct(needs)}%)`, sub: "Housing, groceries, transport, health", value: needs, color: "text-neutral-900" },
    { label: `Flexible wants (${pct(wants)}%)`, sub: "Dining, shopping, subscriptions, travel", value: wants, color: "text-neutral-900" },
    { label: `Net savings (${pct(net)}%)`, sub: "Emergency, travel, reserve", value: net, color: net >= 0 ? "text-teal-700" : "text-rose-600" },
  ];

  // ---- add goal form ----
  const [showForm, setShowForm] = useState(false);
  const initialValues = { name: "", target: "", current: "", monthly: "" };
  const totalSaved = goals.reduce((s, g) => s + g.currentAmount, 0);
  const totalMonthly = goals.reduce((s, g) => s + (g.monthlyContribution || 0), 0);
  const [form, setForm] = useState(initialValues);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const target = Number(form.target);
    if (!user || !form.name.trim() || target <= 0) return;

    await addSavingGoal({
      userId: user.uid,
      name: form.name.trim(),
      targetAmount: target,
      currentAmount: Number(form.current || 0),
      monthlyContribution: Number(form.monthly || 0),
    });
    setShowForm(false);
    setForm(initialValues);
  };

  const card = "bg-white border border-neutral-200 rounded-2xl p-6";

  return (
    <div className="flex flex-col gap-6 p-6">
      {/* ---------- Chart ---------- */}
      <div className={card}>
        <div className="flex justify-between gap-4">
          <div>
            <h2 className="font-semibold text-neutral-900">6-month cashflow trend</h2>
            <p className="text-sm text-neutral-500">
              Average monthly savings rate: {avgRate.toFixed(1)}% ({avgNet >= 0 ? "+" : "-"}$
              {Math.abs(Math.round(avgNet)).toLocaleString()}/mo)
            </p>
          </div>
          <div className="flex gap-4 text-xs text-neutral-600 h-fit">
            <span className="flex items-center gap-1.5"><i className="w-2.5 h-2.5 rounded-full bg-teal-700" />Income</span>
            <span className="flex items-center gap-1.5"><i className="w-2.5 h-2.5 rounded-full bg-[#003d1f]" />Expenses</span>
          </div>
        </div>

        <div className="relative mt-8 ml-12 h-56">
          {/* gridlines + y labels */}
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="absolute inset-x-0 border-t border-neutral-200" style={{ bottom: `${(i / 3) * 100}%` }}>
              <span className="absolute -left-12 -translate-y-1/2 w-10 text-right text-[11px] text-neutral-400">
                {short(step * i)}
              </span>
            </div>
          ))}

          {/* bars */}
          <div className="absolute inset-0 flex justify-around px-4">
            {months.map((m) => (
              <div key={m.name} className="relative flex-1 flex justify-center items-end gap-1.5">
                <div className="w-6 rounded-t-md bg-teal-700" style={{ height: `${(m.income / chartMax) * 100}%` }} />
                <div className="w-6 rounded-t-md bg-[#003d1f]" style={{ height: `${(m.expenses / chartMax) * 100}%` }} />
                <span className={`absolute -bottom-6 text-xs ${m.current ? "font-bold text-neutral-900" : "text-neutral-500"}`}>
                  {m.name}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="h-6" />
      </div>

      {/* ---------- Add goal form ---------- */}
      {showForm && (
        <div className="bg-white border border-neutral-300 rounded-2xl p-6">
          <h2 className="text-xl font-semibold mb-1">Add savings goal</h2>
          <p className="text-neutral-600 mb-4">
            Set a target and track your progress toward it.
          </p>
          <form className="grid grid-cols-1 md:grid-cols-2 gap-4" onSubmit={handleSubmit}>
            <label className="flex flex-col gap-1 text-sm text-neutral-700 md:col-span-2">
              Goal name
              <input
                type="text"
                placeholder="e.g. Emergency fund"
                name="name"
                value={form.name}
                onChange={handleChange}
                className="border border-neutral-400 rounded-xl p-2 outline-none"
                required
              />
            </label>
            <label className="flex flex-col gap-1 text-sm text-neutral-700">
              Target amount
              <input
                type="number"
                min="0"
                step="0.01"
                placeholder="0.00"
                name="target"
                value={form.target}
                onChange={handleChange}
                className="border border-neutral-400 rounded-xl p-2 outline-none"
                required
              />
            </label>
            <label className="flex flex-col gap-1 text-sm text-neutral-700">
              Already saved
              <input
                type="number"
                min="0"
                step="0.01"
                placeholder="0.00"
                name="current"
                value={form.current}
                onChange={handleChange}
                className="border border-neutral-400 rounded-xl p-2 outline-none"
              />
            </label>
            <label className="flex flex-col gap-1 text-sm text-neutral-700 md:col-span-2">
              Monthly saving (optional)
              <input
                type="number"
                min="0"
                step="0.01"
                placeholder="e.g. 1000"
                name="monthly"
                value={form.monthly}
                onChange={handleChange}
                className="border border-neutral-400 rounded-xl p-2 outline-none"
              />
            </label>
            <div className="md:col-span-2 flex gap-3">
              <Button type="submit" text="Save goal" variant="secondary" />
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* ---------- Goals ---------- */}
        <div className={card}>
          <div className="flex justify-between items-start">
            <div>
              <h2 className="font-semibold text-neutral-900">Savings goals</h2>
              <p className="text-sm text-neutral-500">
                {money(totalSaved)} saved across {goals.length} active targets
              </p>
            </div>
            <div className="text-right">
              <p className="font-mono text-sm font-semibold text-teal-700">
                +${totalMonthly.toLocaleString()}/mo
              </p>
              <button onClick={() => setShowForm(true)} className="text-xs text-teal-700 hover:underline">
                + Add goal
              </button>
            </div>
          </div>

          <div className="mt-4 space-y-3">
            {goals.map((g) => {
              const percent = Math.min(100, (g.currentAmount / g.targetAmount) * 100);
              const change = (n: number) =>
                updateSavingGoal(g.id, { currentAmount: Math.max(0, g.currentAmount + n) });

              return (
                <div key={g.id} className="bg-stone-100 border border-neutral-200 rounded-xl p-4">
                  <div className="flex justify-between text-sm font-semibold">
                    <span>{g.name}</span>
                    <span className="font-mono">${g.currentAmount} / ${g.targetAmount}</span>
                  </div>
                  <div className="h-1.5 mt-2 bg-neutral-300 rounded-full">
                    <div className="h-full bg-[#004225] rounded-full" style={{ width: `${percent}%` }} />
                  </div>
                  <div className="flex justify-between items-center mt-2 text-xs">
                    <span className="text-neutral-500">
                      {percent.toFixed(0)}% funded
                      {g.monthlyContribution
                        ? ` · $${g.monthlyContribution.toLocaleString()}/mo · ${Math.max(
                            0,
                            Math.ceil((g.targetAmount - g.currentAmount) / g.monthlyContribution),
                          )} mo left`
                        : ""}
                    </span>
                    <div className="flex gap-1.5">
                      <button onClick={() => change(100)} className="px-2 py-1 bg-white border rounded">+ Add $100</button>
                      <button onClick={() => change(-100)} className="px-2 py-1 bg-white border rounded">Withdraw $100</button>
                      <button onClick={() => deleteSavingGoal(g.id)} className="px-2 text-rose-600">✕</button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ---------- Split ---------- */}
        <div className={`${card} flex flex-col`}>
          <h2 className="font-semibold text-neutral-900">
            {selectedMonth.toLocaleString("en-US", { month: "long" })} cashflow split
          </h2>
          <p className="text-sm text-neutral-500">
            {pct(needs)} / {pct(wants)} / {pct(net)} needs-wants-savings ratio
          </p>

          <div className="mt-4 divide-y divide-neutral-200">
            {split.map((r) => (
              <div key={r.label} className="flex justify-between items-center py-3">
                <div>
                  <p className="text-sm text-neutral-900">{r.label}</p>
                  <p className="text-[11px] text-neutral-500">{r.sub}</p>
                </div>
                <span className={`font-mono text-sm font-semibold ${r.color}`}>{money(r.value)}</span>
              </div>
            ))}
          </div>

          <div className="mt-auto pt-6">
            <div className="flex justify-between items-center bg-stone-100 border border-neutral-200 rounded-xl px-4 py-3">
              <span className="text-sm text-neutral-700">Projected year-end net</span>
              <span className="font-mono text-lg font-bold text-teal-800">
                {avgNet >= 0 ? "+" : ""}{money(avgNet * 12)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cashflow;