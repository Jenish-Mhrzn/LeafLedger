import {
  collection,
  query,
  where,
  onSnapshot,
  doc,
  deleteDoc,
  updateDoc,
} from "firebase/firestore";
import { db } from "../lib/firebase";
import type { Budget } from "../types/Types";

//get budget
export const getBudgets =  (
  userId: string,
  callback: (budget: Budget[]) => void,
) => {
  const q = query(collection(db, "budgets"), where("userId", "==", userId));

  const unsubscribe = onSnapshot(q, (snapshot) => {
    const data = snapshot.docs.map((item) => ({
      id: item.id,
      ...item.data(),
    })) as Budget[];

    callback(data);
  });

  return unsubscribe;
};

//delete budget
export const deleteBudget = async (id: string)=>{
  await deleteDoc(doc(db,"budgets",id))
}

// //update buget
// export const updateBudget = async (id: string) => {
//   await updateDoc(doc(db, "budgets", id)), {
//     name:
//   }
// }
