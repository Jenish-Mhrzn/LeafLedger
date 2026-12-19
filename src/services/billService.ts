import {
  collection,
  query,
  where,
  onSnapshot,
  doc,
  addDoc,
  deleteDoc,
} from "firebase/firestore";
import { db } from "../lib/firebase";

export type Bill = {
  id: string;
  userId: string;
  name: string;
  amount: number;
  dueDay: number; // day of the month (1-31)
};

export const getBills = (userId: string, callback: (bills: Bill[]) => void) => {
  const q = query(collection(db, "bills"), where("userId", "==", userId));

  return onSnapshot(q, (snapshot) => {
    const data = snapshot.docs.map((item) => ({
      id: item.id,
      ...item.data(),
    })) as Bill[];

    callback(data);
  });
};

export const addBill = async (bill: Omit<Bill, "id">) => {
  await addDoc(collection(db, "bills"), bill);
};

export const deleteBill = async (id: string) => {
  await deleteDoc(doc(db, "bills", id));
};

// Paying a bill = adding an expense transaction linked to the bill (billId)
export const payBill = async (params: {
  userId: string;
  bill: Bill;
  date: string; // YYYY-MM-DD
}) => {
  const { userId, bill, date } = params;
  await addDoc(collection(db, "transactions"), {
    userId,
    type: "expense",
    amount: bill.amount,
    category: "Bills",
    date,
    merchant: bill.name,
    description: "",
    billId: bill.id,
  });
};