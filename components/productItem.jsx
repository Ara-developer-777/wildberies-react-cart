'use client'

import { useContext } from "react";
import { CartContext } from "@/context/CartContext";
import Link from "next/link";

export default function ProductItem({product}) {

  const { add } = useContext(CartContext);

  return (
    <div className=" w-[300px] shadow-xl px-2 py-4">
        <div className=" h-[250] flex justify-center">
            <img src={product.image} alt="img" className=" h-full"/>
        </div>

        <div>
            <p className=" text-[20px] font-bold px-3 pt-3">${product.price}</p>
            <p className=" text-[18px] font-medium p-3">{product.title.slice(0,23)}...</p>
        </div>

        <div className=" flex gap-3 p-3">
            <button onClick={() => add(product)} className=" bg-slate-400 py-1 px-2 rounded-sm text-[18px] w-full hover:bg-slate-600 hover:text-white cursor-pointer">add to cart</button>
            <Link href={'/product/' +product.id} className=" bg-pink-500 py-1 px-2 rounded-sm text-[18px] text-white w-full hover:bg-pink-700 cursor-pointer">view details</Link>
        </div>
    </div>
  )
}
