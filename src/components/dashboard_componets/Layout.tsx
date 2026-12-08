import { useState } from "react";
import Sidebar from "./Sidebar";
import { Outlet, useLocation } from "react-router-dom";

const Layout = () => {
  type PagePath =
    | "/dashboard"
    | "/dashboard/transactions"
    | "/dashboard/budgetplanner"
    | "/dashboard/cashflow"
    | "/dashboard/bills";
  const pageTitle: Record<PagePath, string> = {
    "/dashboard": "Monthly budget",
    "/dashboard/transactions": "Expenses & income tracker",
    "/dashboard/budgetplanner": "Budget category planner",
    "/dashboard/cashflow": "Savings & cashflow overview",
    "/dashboard/bills": "Recurring bills",
  };
  const [sideBarOpen, setSideBarOpen] = useState(false);
  const location = useLocation();

  const currentTitle =
    pageTitle[location.pathname as PagePath] || "Monthly budget";
  return (
    <div className="flex flex-row  h-screen">
      <Sidebar sideBarOpen={sideBarOpen} setSideBarOpen={setSideBarOpen} />
      <main className="flex-1 overflow-y-auto  ">
        <header className=" py-3 border-b bg-white ">
          <div className=" flex justify-between items-center px-10">
            <button
              className="p-2 text-xl font-bold lg:hidden"
              onClick={() => setSideBarOpen(!sideBarOpen)}
            >
              ☰
            </button>
            <div>
              <h1 className="text-xl font-semibold">{currentTitle}</h1>
              <p className="text-neutral-600">
                Lorem ipsum dolor sit, amet consectetur adipisicing elit.
                Dolores
              </p>
            </div>
            <div className="flex gap-3">
              <button>Calender</button>
              <button>Export Csv</button>
            </div>
          </div>
        </header>
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
