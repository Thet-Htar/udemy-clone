import { createContext } from "react";
import type { Course } from "../student/HomeComponent";

interface CartContextType {
    items : Course[]; //don't need to think about quantity
    addItem : (item : Course) => void;
    removeItem : (id : number) => void;
    clearCart: () => void;
    totalCost: number
}
//don't do mount ,unmount functions
export const CartContext = createContext<CartContextType | undefined>(undefined);
