import {
  collection,
  query,
  where,
  onSnapshot,
  doc,
  deleteDoc,
} from "firebase/firestore";

import { db } from "../lib/firebase";
import type { Transaction } from "../components/dashboard_components/AddTransactionModal";

// Get transactions 
export const getTransactions = (
  userId: string,
  callback: (transactions: Transaction[]) => void
) => {
  const q = query(
    collection(db, "transactions"),
    where("userId", "==", userId)
  );

  const unsubscribe = onSnapshot(q, (snapshot) => {
    const data = snapshot.docs.map((item) => ({
      id: item.id,
      ...item.data(),
    })) as Transaction[];

    callback(data);
  });

  return unsubscribe;
};

// Delete transaction
export const deleteTransaction = async (id: string) => {
  await deleteDoc(doc(db, "transactions", id));
};
