import { useState } from "react";
import { FaBars } from "react-icons/fa6";
import Sidebar from "./Sidebar";
import AddTransactionModal, { type Transaction } from "./AddTransactionModal";
import { Outlet, useLocation } from "react-router-dom";

type PagePath =
  | "/dashboard"
  | "/dashboard/transactions"
  | "/dashboard/budgetplanner"
  | "/dashboard/cashflow"
  | "/dashboard/bills";

const pageMeta: Record<PagePath, { title: string; subtitle: string }> = {
  "/dashboard": {
    title: "Monthly budget",
    subtitle: "Track your income, spending, and savings in one calm workspace.",
  },
  "/dashboard/transactions": {
    title: "Expenses & income tracker",
    subtitle: "Review every transaction and keep your monthly ledger up to date.",
  },
  "/dashboard/budgetplanner": {
    title: "Budget category planner",
    subtitle: "Set limits for each category and see how your plan fits the month.",
  },
  "/dashboard/cashflow": {
    title: "Savings & cashflow overview",
    subtitle: "Follow your cashflow trends and grow your saving pots over time.",
  },
  "/dashboard/bills": {
    title: "Recurring bills",
    subtitle: "Keep track of upcoming bills so nothing important slips through.",
  },
};

export type DashboardOutletContext = {
  openAddTransaction: () => void;
  transactions: Transaction[];
};

const Layout = () => {
  const [sideBarOpen, setSideBarOpen] = useState(false);
  const [showAddTransaction, setShowAddTransaction] = useState(false);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const location = useLocation();

  const currentMeta =
    pageMeta[location.pathname as PagePath] ?? pageMeta["/dashboard"];

  const openAddTransaction = () => {
    setShowAddTransaction(true);
    setSideBarOpen(false);
  };

  const handleSaveTransaction = (transaction: Omit<Transaction, "id">) => {
    setTransactions((prev) => [
      { ...transaction, id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}` },
      ...prev,
    ]);
    setShowAddTransaction(false);
  };

  return (
    <div className="flex flex-row  h-screen">
      <Sidebar
        sideBarOpen={sideBarOpen}
        setSideBarOpen={setSideBarOpen}
        onAddTransaction={openAddTransaction}
      />
      <main className="flex-1 overflow-y-auto  ">
        <header className=" py-3 border-b bg-white ">
          <div className=" flex justify-between items-center px-10">
            <button
              type="button"
              className="p-2 text-xl font-bold lg:hidden"
              onClick={() => setSideBarOpen((open) => !open)}
              aria-label="Open sidebar"
              aria-expanded={sideBarOpen}
              aria-controls="dashboard-sidebar"
            >
              <FaBars />
            </button>
            <div>
              <h1 className="text-xl font-semibold">{currentMeta.title}</h1>
              <p className="text-neutral-600">{currentMeta.subtitle}</p>
            </div>
            <div className="flex gap-3">
              <button type="button" className="text-neutral-700" title="Coming soon">
                Calendar
              </button>
              <button type="button" className="text-neutral-700" title="Coming soon">
                Export CSV
              </button>
            </div>
          </div>
        </header>
        <Outlet
          context={{ openAddTransaction, transactions } satisfies DashboardOutletContext}
        />
      </main>
      <AddTransactionModal
        open={showAddTransaction}
        onClose={() => setShowAddTransaction(false)}
        onSave={handleSaveTransaction}
      />
    </div>
  );
};

export default Layout;
