import {
  collection,
  query,
  where,
  onSnapshot,
  doc,
  deleteDoc,
  addDoc,
  updateDoc,
} from "firebase/firestore";
import { db } from "../lib/firebase";
import type { SavingGoal } from "../types/Types";

export const getSavingGoals = (
  userId: string,
  callback: (goals: SavingGoal[]) => void,
) => {
  const q = query(collection(db, "savingGoals"), where("userId", "==", userId));

  const unsubscribe = onSnapshot(q, (snapshot) => {
    const data = snapshot.docs.map((item) => ({
      id: item.id,
      ...item.data(),
    })) as SavingGoal[];

    callback(data);
  });

  return unsubscribe;
};

export const addSavingGoal = async (goal: Omit<SavingGoal, "id">) => {
  await addDoc(collection(db, "savingGoals"), goal);
};

export const updateSavingGoal = async (
  id: string,
  updates: Partial<Pick<SavingGoal, "name" | "targetAmount" | "currentAmount">>,
) => {
  await updateDoc(doc(db, "savingGoals", id), updates);
};

export const deleteSavingGoal = async (id: string) => {
  await deleteDoc(doc(db, "savingGoals", id));
};
