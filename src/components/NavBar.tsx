import { Link } from "react-router-dom";
import Button from "./Button";
import logo from "../assets/Background.png";
const NavBar = () => {
  return (
    <nav className="flex  flex-row items-center justify-between sm:px-10 lg:px-15 py-4 border-b border-neutral-400 bg-white">
      <div className="flex flex-row items-center gap-2">
        <img src={logo} alt="" />
        <h1 className="font-semibold">LeafLedger</h1>
      </div>
      <ul className="flex flex-row gap-8 text-neutral-700 ">
        <li className="cursor-pointer">Features</li>
        <li className="cursor-pointer">Transictions</li>
        <li className="cursor-pointer">BudgetPlanner</li>
        <li className="cursor-pointer">Cashflow & Savings</li>
      </ul>
      <div className="flex flex-row gap-6">
        <Link to={"/login"}>
          <Button variant="primary" text="Log in" />
        </Link>

        <Link to={"/dashboard"}>
          <Button variant="secondary" text="open dashboard" />
        </Link>
      </div>
    </nav>
  );
};

export default NavBar;
