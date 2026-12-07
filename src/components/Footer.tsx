const Footer = () => {
  return (
    <div className="px-10 bg-white">
      <div className="py-5 flex items-center justify-between">
        <span>LeafLegder.Personal Budget & Expense Workspace</span>
        <ul className="flex flex-row gap-8 text-neutral-700 ">
          <li className="cursor-pointer">Dashboard</li>
          <li className="cursor-pointer">Transictions</li>
          <li className="cursor-pointer">BudgetPlanner</li>
          <li className="cursor-pointer">Cashflow & Savings</li>
        </ul>
      </div>
    </div>
  );
};

export default Footer;
