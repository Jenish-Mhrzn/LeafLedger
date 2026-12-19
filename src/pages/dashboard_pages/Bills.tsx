import { useEffect, useMemo, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { FaFileInvoiceDollar } from "react-icons/fa6";
import { CiSearch } from "react-icons/ci";
import EmptyCard from "../../components/dashboard_components/EmptyCard";
import Button from "../../components/Button";
import type { DashboardOutletContext } from "../../components/dashboard_components/Layout";
import type { Transaction } from "../../components/dashboard_components/AddTransactionModal";
import { useAuth } from "../../context/AuthContext";
import {
  getTransactions,
  deleteTransaction,
} from "../../services/transactionService";
import {
  getBills,
  addBill,
  deleteBill,
  payBill,
} from "../../services/billService";
import type { Bill } from "../../services/billService";

// a transaction that may belong to a bill
type BillTransaction = Transaction & { billId?: string };
type Status = "Paid" | "Due soon" | "Upcoming" | "Overdue";

const badge: Record<Status, string> = {
  Paid: "bg-emerald-100 text-emerald-700",
  "Due soon": "bg-amber-100 text-amber-700",
  Upcoming: "bg-stone-200 text-neutral-600",
  Overdue: "bg-rose-100 text-rose-700",
};

const money = (n: number) =>
  `$${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

const ordinal = (n: number) => {
  const s = ["th", "st", "nd", "rd"];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
};

const pad = (n: number) => String(n).padStart(2, "0");

const Bills = () => {
  const { selectedMonth } = useOutletContext<DashboardOutletContext>();
  const { user } = useAuth();

  const [bills, setBills] = useState<Bill[]>([]);
  const [transactions, setTransactions] = useState<BillTransaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("due-asc");

  // add bill form
  const [showForm, setShowForm] = useState(false);
  const initialValues = { name: "", amount: "", dueDay: "" };
  const [form, setForm] = useState(initialValues);

  useEffect(() => {
    if (!user) return;
    const unsubBills = getBills(user.uid, (data) => {
      setBills(data);
      setLoading(false);
    });
    const unsubTx = getTransactions(user.uid, setTransactions);
    return () => {
      unsubBills();
      unsubTx();
    };
  }, [user]);

  // ---- dates ----
  const today = new Date();
  const year = selectedMonth.getFullYear();
  const month = selectedMonth.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const isCurrentMonth =
    year === today.getFullYear() && month === today.getMonth();
  const isPastMonth =
    year < today.getFullYear() ||
    (year === today.getFullYear() && month < today.getMonth());
  const dayOf = (bill: Bill) => Math.min(bill.dueDay, daysInMonth); // 31st -> last day of short months

  // ---- work out each bill's status for the selected month ----
  const rows = useMemo(() => {
    return bills.map((bill) => {
      // the expense transaction that paid this bill in the selected month (if any)
      const payment = transactions.find((t) => {
        if (t.billId !== bill.id || !t.date) return false;
        const [y, m] = t.date.split("-").map(Number);
        return y === year && m - 1 === month;
      });

      const day = dayOf(bill);
      let status: Status = "Upcoming";
      if (payment) status = "Paid";
      else if (isPastMonth || (isCurrentMonth && day < today.getDate()))
        status = "Overdue";
      else if (isCurrentMonth && day - today.getDate() <= 5)
        status = "Due soon";

      return { bill, day, status, payment };
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bills, transactions, year, month]);

  // ---- search + sort ----
  const visible = rows
    .filter((r) => r.bill.name.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      if (sort === "due-desc") return b.day - a.day;
      if (sort === "amount-desc") return b.bill.amount - a.bill.amount;
      if (sort === "amount-asc") return a.bill.amount - b.bill.amount;
      return a.day - b.day;
    });

  // ---- summary cards ----
  const paid = rows.filter((r) => r.status === "Paid");
  const dueSoon = rows.filter((r) => r.status === "Due soon");
  const upcoming = rows.filter(
    (r) => r.status === "Due soon" || r.status === "Upcoming",
  );
  const sumOf = (list: typeof rows) =>
    list.reduce((s, r) => s + r.bill.amount, 0);
  const lastDue = upcoming.length
    ? Math.max(...upcoming.map((r) => r.day))
    : null;

  // ---- actions ----
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const amount = Number(form.amount);
    const dueDay = Number(form.dueDay);
    if (!user || !form.name.trim() || amount <= 0 || dueDay < 1 || dueDay > 31)
      return;

    await addBill({ userId: user.uid, name: form.name.trim(), amount, dueDay });
    setShowForm(false);
    setForm(initialValues);
  };

  const markPaid = (bill: Bill, day: number) => {
    if (!user) return;
    // paid today if we're in the current month, otherwise on its due date
    const date = isCurrentMonth
      ? today.toLocaleDateString("en-CA")
      : `${year}-${pad(month + 1)}-${pad(day)}`;
    payBill({ userId: user.uid, bill, date });
  };

  const card = "bg-white border border-neutral-200 rounded-2xl p-5";
  const th = "px-5 py-3 text-xs font-medium text-neutral-500";

  return (
    <div className="p-6 md:p-8 flex flex-col gap-6">
      {/* ---------- Add bill form ---------- */}
      {showForm && (
        <div className="bg-white border border-neutral-300 rounded-2xl p-6">
          <h2 className="text-xl font-semibold mb-1">Add recurring bill</h2>
          <p className="text-neutral-600 mb-4">
            Track a bill so you know what is due each month.
          </p>
          <form
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
            onSubmit={handleSubmit}
          >
            <label className="flex flex-col gap-1 text-sm text-neutral-700 md:col-span-2">
              Bill name
              <input
                type="text"
                placeholder="e.g. Rent"
                name="name"
                value={form.name}
                onChange={handleChange}
                className="border border-neutral-400 rounded-xl p-2 outline-none"
                required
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
                required
              />
            </label>
            <label className="flex flex-col gap-1 text-sm text-neutral-700">
              Due day of month
              <input
                type="number"
                min="1"
                max="31"
                placeholder="1"
                name="dueDay"
                value={form.dueDay}
                onChange={handleChange}
                className="border border-neutral-400 rounded-xl p-2 outline-none"
                required
              />
            </label>
            <div className="md:col-span-2 flex gap-3">
              <Button type="submit" text="Save bill" variant="secondary" />
              <Button
                type="button"
                text="Cancel"
                variant="primary"
                onClick={() => {
                  setShowForm(false);
                  setForm(initialValues);
                }}
              />
            </div>
          </form>
        </div>
      )}

      {loading ? (
        <p>Loading.....</p>
      ) : bills.length === 0 ? (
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
      ) : (
        <>
          {/* ---------- Summary cards ---------- */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className={card}>
              <p className="text-xs text-neutral-500">
                Paid bills ({paid.length})
              </p>
              <h2 className="text-3xl font-semibold text-emerald-700 mt-2">
                {money(sumOf(paid))}
              </h2>
              <p className="text-sm text-neutral-500 mt-2">
                {paid.length
                  ? `${paid
                      .map((r) => r.bill.name)
                      .slice(0, 2)
                      .join(" & ")} cleared`
                  : "Nothing paid yet"}
              </p>
            </div>
            <div className={card}>
              <p className="text-xs text-neutral-500">
                Due soon ({dueSoon.length})
              </p>
              <h2 className="text-3xl font-semibold text-orange-700 mt-2">
                {money(sumOf(dueSoon))}
              </h2>
              <p className="text-sm text-neutral-500 mt-2">
                Due within the next 5 days
              </p>
            </div>
            <div className={card}>
              <p className="text-xs text-neutral-500">
                Total upcoming ({upcoming.length})
              </p>
              <h2 className="text-3xl font-semibold text-neutral-900 mt-2">
                {money(sumOf(upcoming))}
              </h2>
              <p className="text-sm text-neutral-500 mt-2">
                {lastDue
                  ? `Scheduled through ${new Date(year, month, lastDue).toLocaleString("en-US", { month: "short", day: "numeric" })}`
                  : "Nothing scheduled"}
              </p>
            </div>
          </div>

          {/* ---------- Table ---------- */}
          <div className="bg-white border border-neutral-200 rounded-2xl overflow-hidden">
            <div className="flex flex-wrap justify-between items-center gap-3 p-4">
              <div className="flex items-center gap-2 bg-stone-100 px-3 py-2 rounded-xl w-full max-w-xs">
                <CiSearch className="text-neutral-500" />
                <input
                  type="text"
                  placeholder="Search bills"
                  className="bg-transparent outline-none text-sm w-full"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <div className="flex items-center gap-3 text-xs text-neutral-500">
                Sort by
                <select
                  className="px-3 py-2 rounded-xl bg-stone-100 text-sm text-neutral-800 outline-none"
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                >
                  <option value="due-asc">Due date (Earliest)</option>
                  <option value="due-desc">Due date (Latest)</option>
                  <option value="amount-desc">Amount (High to low)</option>
                  <option value="amount-asc">Amount (Low to high)</option>
                </select>
                <button
                  onClick={() => setShowForm(true)}
                  className="px-3 py-2 rounded-xl bg-[#004225] text-white text-sm font-medium"
                >
                  + Add bill
                </button>
              </div>
            </div>

            <table className="w-full text-left">
              <thead className="bg-stone-100 border-y border-neutral-200">
                <tr>
                  <th className={th}>Bill title</th>
                  <th className={th}>Due date</th>
                  <th className={th}>Status</th>
                  <th className={`${th} text-right`}>Amount</th>
                  <th className={`${th} text-right`}>Action</th>
                </tr>
              </thead>
              <tbody>
                {visible.map(({ bill, day, status, payment }) => (
                  <tr
                    key={bill.id}
                    className="border-b border-neutral-200 last:border-b-0"
                  >
                    <td className="px-5 py-3.5 text-sm font-medium text-neutral-900">
                      {bill.name}
                    </td>
                    <td className="px-5 py-3.5 text-xs font-mono text-neutral-600">
                      Monthly · {ordinal(day)}
                    </td>
                    <td className="px-5 py-3.5">
                      <span
                        className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${badge[status]}`}
                      >
                        {status}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-sm font-mono text-right text-neutral-900">
                      {money(bill.amount)}
                    </td>
                    <td className="px-5 py-3.5 text-right whitespace-nowrap">
                      {payment ? (
                        <button
                          onClick={() => deleteTransaction(payment.id)}
                          className="text-xs text-neutral-500 hover:underline mr-3"
                        >
                          Undo
                        </button>
                      ) : (
                        <button
                          onClick={() => markPaid(bill, day)}
                          className="text-xs px-2.5 py-1 bg-white border border-neutral-300 rounded-md hover:bg-neutral-50 mr-3"
                        >
                          Mark paid
                        </button>
                      )}
                      <button
                        onClick={() => deleteBill(bill.id)}
                        className="text-xs text-rose-600 hover:underline"
                        aria-label={`Delete ${bill.name}`}
                      >
                        ✕
                      </button>
                    </td>
                  </tr>
                ))}
                {visible.length === 0 && (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-5 py-6 text-center text-sm text-neutral-500"
                    >
                      No matching bills.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
};

export default Bills;
