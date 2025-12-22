"use client";

import Link from "next/link";
import { useContext } from "react";
import { CartContext } from "@/context/CartContext";

export default function Basket() {
  const { orders, plus, minus, removeOrder, total, countProduct } = useContext(CartContext);


  if (!orders.length) {
    return (
      <div className="flex flex-col items-center justify-center text-center my-10 p-10 bg-slate-100 rounded-2xl w-[80%] mx-auto">
        {/* Иконка корзины */}
        <img src="/empty-cart.svg" alt="empty cart" className="w-28 h-28 mb-6 opacity-70" />

        {/* Заголовок */}
        <h2 className="text-2xl font-semibold text-gray-700">
          Your cart is currently empty
        </h2>

        {/* Подзаголовок */}
        <p className="text-gray-500 mt-2">
          Looks like you haven’t added anything yet.
        </p>

        {/* Кнопка */}
        <Link
          href="/"
          className="mt-6 px-6 py-3 bg-purple-600 text-white text-lg rounded-xl shadow hover:bg-purple-700 transition"
        >
          Continue Shopping
        </Link>
      </div>
  )}

  return (
    <div className=" flex justify-between bg-slate-100 p-10 px-20 min-h-screen">

      <div className=" bg-white w-[950px] rounded-4xl p-8 h-[max-content]">
        <div>
          <h2 className=" font-bold text-2xl">Cart</h2>
          <p>{countProduct} product</p>
        </div>

        <div>
          {orders.map((elem) => (
            <div key={elem.id} className=" flex gap-10 my-10">
              <img src={elem.image} alt={elem.title} width={100}/>

              <div className=" flex flex-col justify-between">
                <p className=" w-[400px]">{elem.title}</p>
                <p className=" w-[400px] text-slate-400">{elem.description.slice(0, 90)}...</p>
                <img src="/trash.svg" alt="trush" onClick={() => removeOrder(elem.id)} width={25} className=" cursor-pointer"/>
              </div>

              <div >
                <button onClick={() => minus(elem.id)} className=" bg-slate-100 rounded-[10px] p-2 font-bold w-9 cursor-pointer hover:bg-slate-200" disabled={elem.quantity <= 1}>-</button>
                <span className=" w-[30px] inline-block text-center font-medium">{elem.quantity}</span>
                <button onClick={() => plus(elem.id)} className=" bg-slate-100 rounded-[10px] p-2 font-bold w-9 cursor-pointer hover:bg-slate-200">+</button>
              </div>

              <div>
                <p className=" text-red-500 font-medium text-[19px]">${(elem.quantity * elem.price).toFixed(2)}</p>
              </div>
            </div>
          ))}
        </div>

      </div>

      <div className=" flex flex-col gap-3 bg-white rounded-3xl p-8 h-[230px] w-[400px]">
        <Link href={'/'} className=" text-pink-600 text-[20px]">Choose your adres</Link>
        <p>Product, {countProduct}</p>
        <h2 className=" text-[22px] font-medium">Total ${total.toFixed(2)}</h2>
        <button className=" bg-purple-600 text-[20px] py-2 w-full rounded-[10px] text-white cursor-pointer">Buy</button>
      </div>

    </div>
  );
}
