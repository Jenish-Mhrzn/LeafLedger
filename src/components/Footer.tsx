import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <div className="px-10 bg-white">
      <div className="py-5 flex items-center justify-between">
        <span>LeafLedger. Personal Budget & Expense Workspace</span>
        <ul className="flex flex-row gap-8 text-neutral-700 ">
          <li>
            <Link to="/dashboard" className="cursor-pointer hover:text-green-800">
              Dashboard
            </Link>
          </li>
          <li>
            <Link to="/dashboard/transactions" className="cursor-pointer hover:text-green-800">
              Transactions
            </Link>
          </li>
          <li>
            <Link to="/dashboard/budgetplanner" className="cursor-pointer hover:text-green-800">
              Budget Planner
            </Link>
          </li>
          <li>
            <Link to="/dashboard/cashflow" className="cursor-pointer hover:text-green-800">
              Cashflow & Savings
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Footer;
