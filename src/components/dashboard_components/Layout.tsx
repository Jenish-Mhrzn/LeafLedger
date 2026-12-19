import { useEffect, useState } from "react";
import { FaBars } from "react-icons/fa6";
import Sidebar from "./Sidebar";
import AddTransactionModal, { type Transaction } from "./AddTransactionModal";
import { Outlet, useLocation } from "react-router-dom";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa6";
import { MdOutlineFileDownload } from "react-icons/md";
import { useAuth } from "../../context/AuthContext";
import { getTransactions } from "../../services/transactionService";
import type { Budget } from "../../types/Types";
import { getBudgets } from "../../services/budgerService";

type PagePath =
  | "/dashboard"
  | "/dashboard/transactions"
  | "/dashboard/budgetplanner"
  | "/dashboard/cashflow"
  | "/dashboard/bills";

export type DashboardOutletContext = {
  openAddTransaction: () => void;
  transactions: Transaction[];
  selectedMonth: Date;
};

const Layout = () => {
  const [sideBarOpen, setSideBarOpen] = useState(false);
  const [showAddTransaction, setShowAddTransaction] = useState(false);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [budgets, setBudgets] = useState<Budget[]>([]);
  const [selectedMonth, setSelectedMonth] = useState(new Date());
  const location = useLocation();
  const { user } = useAuth();

  //getting transaction for the total entries count
  useEffect(() => {
    if (!user) {
      setTransactions([]);
      return;
    }
    const unsubscribe = getTransactions(user.uid, (data) => {
      setTransactions(data);
    });

    return () => unsubscribe();
  }, [user]);

  const transactionsForMonth = transactions.filter((transaction) => {
    if (!transaction.date) return false;
    const [year, month] = transaction.date.split("-").map(Number);
    if (!year || !month) return false;
    return (
      month - 1 === selectedMonth.getMonth() &&
      year === selectedMonth.getFullYear()
    );
  });

  const transactionCount = transactionsForMonth.length;

  //getting budgets for the toral entries count
  useEffect(() => {
    if (!user) {
      setBudgets([]);
      return;
    }
    const unsubscribe = getBudgets(user.uid, (data) => {
      const currentMonth = `${selectedMonth.getFullYear()}-${String(
        selectedMonth.getMonth() + 1,
      ).padStart(2, "0")}`;
      const filteredBudgets = data.filter(
        (budget) => budget.month === currentMonth,
      );
      setBudgets(filteredBudgets);
    });

    return () => unsubscribe();
  }, [user,selectedMonth]);

  const budgetCount = budgets.length;

  // calender handler
  const handleMonthChange = (direction: number) => {
    setSelectedMonth((prev) => {
      const newDate = new Date(prev);
      newDate.setMonth(newDate.getMonth() + direction);
      return newDate;
    });
  };

  const monthLabel = selectedMonth.toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });

  const label = selectedMonth.toLocaleDateString("en-US", {
    month: "long",
  });

  //page title and subtitles
  const pageMeta: Record<PagePath, { title: string; subtitle: string }> = {
    "/dashboard": {
      title: "Monthly budget",
      subtitle:
        "Track your income, spending, and savings in one calm workspace.",
    },
    "/dashboard/transactions": {
      title: "Expenses & income tracker",
      subtitle: `${transactionCount} ${transactionCount === 1 ? "entry" : "entries"} recorded for ${label}`,
    },
    "/dashboard/budgetplanner": {
      title: "Budget category planner",
      subtitle: `${budgetCount} spending envelopes created`,
    },
    "/dashboard/cashflow": {
      title: "Savings & cashflow overview",
      subtitle: "Track income, spending, and progress toward your savings goals.",
    },
    "/dashboard/bills": {
      title: "Recurring bills",
      subtitle: `0 scheduled bills for ${label}.`,
    },
  };

  const currentMeta =
    pageMeta[location.pathname as PagePath] ?? pageMeta["/dashboard"];

  const openAddTransaction = () => {
    setShowAddTransaction(true);
    setSideBarOpen(false);
  };

  const handleSaveTransaction = () => {
    // Firestore onSnapshot in Layout keeps transactions in sync.
    setShowAddTransaction(false);
  };

  //handle the export csv
  const handleExportCSV = () => {
    const header = ["Type", "Amount", "Catgory", "Date", "Note"];

    const rows = transactions.map((t) => [
      t.type,
      t.amount,
      t.category,
      t.date,
      t.merchant,
      t.description,
    ]);
    const csv = [header, ...rows].map((row) => row.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "transactions.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-row  h-screen">
      <Sidebar
        sideBarOpen={sideBarOpen}
        setSideBarOpen={setSideBarOpen}
        onAddTransaction={openAddTransaction}
      />
      <main className="flex-1 overflow-y-auto  ">
        <header className=" py-3 border-b bg-white border-neutral-300 sticky top-0 left-0 right-0 ">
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
              <div className="flex items-center gap-3 border border-neutral-300 bg-stone-200 px-2 py-1 rounded-xl ">
                <button
                  type="button"
                  onClick={() => handleMonthChange(-1)}
                  className="p-1 cursor-pointer"
                  aria-label="Previous month"
                >
                  <FaChevronLeft />
                </button>

                <span className="text-center">{monthLabel}</span>

                <button
                  type="button"
                  onClick={() => handleMonthChange(1)}
                  className="p-1 cursor-pointer"
                  aria-label="Next month"
                >
                  <FaChevronRight />
                </button>
              </div>
              <button
                type="button"
                className="flex  items-center text-neutral-700 gap-2 border-neutral-300 bg-stone-200 px-3 py-1 rounded-xl"
                onClick={handleExportCSV}
              >
                <MdOutlineFileDownload />
                Export CSV
              </button>
            </div>
          </div>
        </header>
        <Outlet
          context={
            {
              openAddTransaction,
              transactions,
              selectedMonth,
            } satisfies DashboardOutletContext
          }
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
