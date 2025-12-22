'use client'

import axios from "axios";
import { createContext, useEffect, useState } from "react";
export const ProductContext = createContext();

export default function ProductProvider({children}) {

    const [products, setproducts] = useState(null);
    const [search, setsearch] = useState('');

    useEffect(() => {
        axios('https://fakestoreapi.com/products')
            .then(res => setproducts(res.data))
            .catch(err => console.log(err));
    }, [])

    const findProductById = (id) => {
      if (products) {
        const product = products.find(elem => elem.id === parseInt(id));
        return product;
      }
    }

  return (
    <ProductContext.Provider value={{products, search, setsearch, findProductById}}>
        {children}
    </ProductContext.Provider>
  )
}

