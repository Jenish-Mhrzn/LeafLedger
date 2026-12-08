import EmptyCard from "../../components/dashboard_componets/EmptyCard";

const BudgetPlanner = () => {
  return (
    <div className="p-10 ">
      <div className="w-full ">
        <EmptyCard
          icon="icon"
          title="No budget categories yet"
          text="Create monthly spending envelopes like Groceries, Housing, or Dining to track how much you have left."
          buttons={[{ text: "Create first budget", variant: "secondary" }]}
        />
      </div>
    </div>
  );
};

export default BudgetPlanner;
