'use client'
import { useContext} from "react";
import { ProductContext } from "@/context/ProductContext";
import ProductItem from "./productItem";

export default function ProductList() {

    const {products} = useContext(ProductContext);
    const {search, setsearch} = useContext(ProductContext);

  return (
    <div className=" flex flex-wrap justify-center gap-5 p-3 top-[100%]">
        {products && products.filter(el => el.title.toLowerCase().includes(search.toLowerCase()))
        .map(elem => <ProductItem key={elem.id} product={elem}/>)}
    </div>
  )
}
