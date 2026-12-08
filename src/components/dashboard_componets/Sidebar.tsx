import Button from "../Button";
import logo from "../../assets/Background.png";
import { Link, NavLink } from "react-router-dom";

type sideBarProps = {
  sideBarOpen: any;
  setSideBarOpen: any;
};
const Sidebar = ({ sideBarOpen, setSideBarOpen }: sideBarProps) => {
  const navItems = [
    { to: "/dashboard", label: "Dashboard" },
    { to: "/dashboard/transactions", label: "Transactions" },
    { to: "/dashboard/budgetplanner", label: "Budget Planner" },
    { to: "/dashboard/cashflow", label: "Cashflow & Savings" },
    { to: "/dashboard/bills", label: "Recurring bills" },
  ];
  return (
    <div
      className={`fixed w-60 h-screen bg-white z-20 ${sideBarOpen ? "translate-x-0" : "-translate-x-64"} lg:translate-x-0 lg:static z-20 border-r`}
    >
      <div className="flex flex-col h-full px-4 py-3">
        <Link to="/">
          <div className="flex gap-3 items-center mt-1">
            <img src={logo} alt="" />
            <h1 className="text-xl font-semibold">LeafLegder</h1>
          </div>
        </Link>
        <Button
          className="text-4xl lg:hidden mb-2 mt-1"
          onClick={() => setSideBarOpen(false)}
        >
          X
        </Button>
        <Button
          text="+ Add transaction"
          variant="secondary"
          className="mt-5 mb-4"
        />
        <div className="mt-2 space-y-1 ">
          {navItems.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/dashboard"}
              onClick={() => setSideBarOpen(false)}
              className={({ isActive }) =>
                `flex gap-4 p-3 rounded-lg cursor-pointer  ${
                  isActive
                    ? "bg-green-100 text-gren-600 font-semibold"
                    : "text-gray-600 hover:bg-gray-100"
                }`
              }
            >
              <h1 className="text-sm">{label}</h1>
            </NavLink>
          ))}
        </div>
        <div className="mt-auto flex items-center gap-3 py-3 border-t border-neutral-400">
          <h1 className="bg-stone-300 p-3 rounded-full">NU</h1>
          <div>
            <h2 className="font-semibold">New User</h2>
            <span>Personal budget</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
