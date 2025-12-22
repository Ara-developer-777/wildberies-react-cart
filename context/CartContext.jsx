"use client";

import { createContext, useState, useEffect } from "react";
export const CartContext = createContext();

export default function CartProvider({ children }) {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const data = localStorage.getItem('orders');
    if (data) {
      setOrders(JSON.parse(data))
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('orders', JSON.stringify(orders));
  }, [orders])

  const add = (product) => {
    const existingProduct = orders.find(elem => elem.id === product.id);

    if (existingProduct) {
      const newOrders = orders.map((elem) => {
        if (elem.id === existingProduct.id) {
          elem.quantity = elem.quantity + 1;
        }
        return elem;
      });
      setOrders(newOrders);
    } else {
      const newOrder = { ...product, quantity: 1 };
      setOrders([...orders, newOrder]);
    }

  };


  const plus = (id) => {
    const newOrders = orders.map(elem => {
      if (elem.id === id) {
        elem.quantity = elem.quantity + 1;
      }
      return elem;
    });

    setOrders(newOrders)
  }

  const minus = (id) => {
    const newOrders = orders.map(elem => {
      if (elem.id === id) {
        elem.quantity = elem.quantity - 1;
      }
      return elem;
    });

    setOrders(newOrders)
  }


  const removeOrder = (id) => {
    const newOrder = orders.filter(elem => (
      elem.id !== id
    ));
    setOrders(newOrder);
  }



  const total = orders.reduce((sum, elem) => sum + elem.quantity * elem.price, 0)
  const countProduct = orders.reduce((sum, elem) => sum + elem.quantity, 0)

  return (
    <CartContext.Provider value={{orders, add, plus, minus, removeOrder, total, countProduct}}>
      {children}
    </CartContext.Provider>
  )
}
