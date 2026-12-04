const NavBar = () => {
  return (
    <nav className="flex  flex-row items-center justify-between sm:px-10 lg:px-15 py-4 border-b border-neutral-400 bg-white">
      <div className="flex flex-row items-center gap-2">
        <p>logo</p>
        <h1 className="font-semibold">LeafLedger</h1>
      </div>
      <ul className="flex flex-row gap-8 text-neutral-700 ">
        <li className="cursor-pointer">Features</li>
        <li className="cursor-pointer">Transictions</li>
        <li className="cursor-pointer">BudgetPlanner</li>
        <li className="cursor-pointer">Cashflow & Savings</li>
      </ul>
      <div className="flex flex-row gap-6">
        <button className="border border-neutral-400 px-4 py-2 rounded-lg cursor-pointer">
          Log in
        </button>
        <button className="bg-[#003B1B] text-white px-3 py-1 rounded-lg cursor-pointer">
          Open dashboard
        </button>
      </div>
    </nav>
  );
};

export default NavBar;
