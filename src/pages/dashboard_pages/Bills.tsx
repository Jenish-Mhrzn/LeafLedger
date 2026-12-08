import EmptyCard from "../../components/dashboard_componets/EmptyCard";
const Bills = () => {
  return (
    <div className="p-10 ">
      <div className="w-full ">
        <EmptyCard
          icon="icon"
          title="No recurring bills tracked"
          text="Add rent, utilities, or subscriptions to see what's paid, due soon, or upcoming each month."
          buttons={[{ text: "Add recurring bill", variant: "secondary" }]}
        />
      </div>
    </div>
  );
};

export default Bills;
