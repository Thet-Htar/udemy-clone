import { useEffect, useState } from "react";
import type { Course } from "../student/HomeComponent";
import { CartContext } from "./CartContext";


export default function CartContentProvider({children}:{children:React.ReactNode}) {

    const[items,setItems]= useState<Course[]>([]);

    const addItem = (course:Course)=>{
        if(detectCourseDuplicate(course)) return;
        setItems(prevItems=>([...prevItems,course]));
        console.log(items);
    }

    const totalCost = items.reduce((total,course)=>total+course.fees,0);

    const removeItem = (courseId:number)=>{
        setItems(items.filter((item)=>item.courseId!==courseId));
    }
    
    const clearCart = ()=>{
        setItems([]);
    }

    const value = {
        items,
        addItem,
        removeItem,
        clearCart,
        totalCost
    }

    const detectCourseDuplicate = (course:Course) =>
        items.find((item)=>item.courseId===course.courseId);
    
    //to check the items list in the cart
     useEffect(()=>{
        console.log(items);
     },[items]);

  return (
    <>
    <CartContext.Provider value={value}>{children}</CartContext.Provider>
    </>
  )
}
