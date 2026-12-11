import { useState, useEffect } from "react";
import { useOutletContext } from "react-router-dom";
import { FaArrowRightArrowLeft } from "react-icons/fa6";
import EmptyCard from "../../components/dashboard_components/EmptyCard";
import GridCard from "../../components/dashboard_components/GridCard";
import type { DashboardOutletContext } from "../../components/dashboard_components/Layout";
import { collection, addDoc, where, query, getDocs } from "firebase/firestore";
import { useAuth } from "../../context/AuthContext";
import { db } from "../../lib/firebase";
import type { Transaction } from "../../components/dashboard_components/AddTransactionModal";

const Transactions = () => {
  const { openAddTransaction } = useOutletContext<DashboardOutletContext>();
  const { user } = useAuth();
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  //get transactions
  const fetchTransactions = async () => {
    if (!user) return;

    try {
      const q = query(
        collection(db, "transactions"),
        where("userId", "==", user.uid),
      );

      const querySnapshot = await getDocs(q);

      const transactionData = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Transaction[];

      setTransactions(transactionData);
    } catch (error) {
      console.error("Error fetching transactions:", error);
    }
  };
  useEffect(() => {
    fetchTransactions();
  }, []);

  return (
    <div className="p-10  ">
      <div className="grid grid-cols-3 gap-3 mb-6">
        <GridCard
          title="Total income received"
          money="$0.00"
          desc="No income logged yet"
        />
        <GridCard
          title="Total expenses"
          money="$0.00"
          desc="No expenses logged yet"
        />
        <GridCard
          title="Net cashflow"
          money="$0.00"
          desc="Waiting for your first entry"
        />
      </div>

      {transactions.length > 0 ? (
        <div>
          {transactions.map((transc, index) => (
            <div key={index}>
              <h1>{transc.type}</h1>
              <h1>{transc.amount}</h1>
              <h1>{transc.date}</h1>
              <h1>{transc.category}</h1>
            </div>
          ))}
        </div>
      ) : (
        <div className="w-full ">
          <EmptyCard
            icon={<FaArrowRightArrowLeft />}
            title="No transactions yet"
            text="Every paycheck or purchase you add will appear here with search, sorting, and category filters."
            buttons={[
              {
                text: "Add first transaction",
                variant: "secondary",
                onClick: openAddTransaction,
              },
            ]}
          />
        </div>
      )}
    </div>
  );
};

export default Transactions;
