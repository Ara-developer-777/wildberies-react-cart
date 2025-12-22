'use client'

import { useContext } from "react";
import { ProductContext } from "@/context/ProductContext";
import { CartContext } from "@/context/CartContext";
import Link from "next/link";

export default function Header() {

  const {search, setsearch} = useContext(ProductContext);
  const { countProduct } = useContext(CartContext);

  return (
    <header className=" sticky top-0 flex items-center justify-between py-5 px-10 bg-gradient-to-r from-[#ff17d8] via-[#c511cb] to-[#4e0dc7]">

        <div className=" flex gap-4">
            <Link href={'/'} className=" text-4xl text-white font-bold">Wildberries</Link>

            <div className=" flex flex-col gap-2 border p-3 rounded-2xl border-white cursor-pointer">
              <div className=" w-[35px] bg-white h-[3px] rounded-2xl"></div>
              <div className=" w-[35px] bg-white h-[3px] rounded-2xl"></div>
              <div className=" w-[35px] bg-white h-[3px] rounded-2xl"></div>
            </div>
        </div>

        <div className=" flex justify-between gap-7 w-[450px] bg-white p-3 rounded-2xl">
            <input type="text" value={search} onChange={e => setsearch(e.target.value)} placeholder="search in the wildberries..." className=" outline-0 w-full"/>
            <img src="/search.svg" alt="search" width={25} height={25}/>
        </div>

        <div className=" flex gap-4">
          <img src="/location.svg" alt="location" className=" w-[35px] cursor-pointer"/>
          <img src="/user.svg" alt="user" className=" w-[35px] cursor-pointer"/>
          <div className=" relative">
            <Link href={'/cartPage'}><img src="/cart.svg" alt="cart" className=" w-[35px] cursor-pointer"/></Link>
            <p className=" absolute top-[-5px] right-[-5px] text-[12px] text-white bg-orange-400 rounded-full px-1">{countProduct}</p>
          </div>
        </div>

    </header>
  )
}
