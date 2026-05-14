import { db } from "../firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

export const saveOrder = async (orderData) => {
  return await addDoc(collection(db, "orders"), {
    ...orderData,
    createdAt: serverTimestamp()
  });
};