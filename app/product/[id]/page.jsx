'use client'
import { useContext, use } from "react";
import { ProductContext } from "@/context/ProductContext";
import { CartContext } from "@/context/CartContext";
import { Star } from "lucide-react"; 

export default function Product({ params }) {
  const { id } = use(params);
  const { findProductById } = useContext(ProductContext);
  const { add } = useContext(CartContext);

  const product = findProductById(id);


  return product && (
    <div className=" mx-auto p-10 grid md:grid-cols-2 gap-10">
      {/* Фото товара */}
      <div className="flex items-center justify-center shadow-2xl p-6">
        <img
          src={product.image}
          alt={product.title}
          className="max-h-[400px]"
        />
      </div>

      {/* Информация о товаре */}
      <div className="flex flex-col gap-6">
        {/* Категория */}
        <span className="self-start bg-pink-100 text-pink-600 text-sm font-medium px-3 py-1 rounded-full">
          {product.category}
        </span>

        {/* Название */}
        <h1 className="text-3xl font-bold leading-snug">{product.title}</h1>

        {/* Рейтинг */}
        <div className="flex items-center gap-2">
          {Array.from({ length: 5 }, (_, i) => (
            <Star
              key={i}
              size={20}
              className={
                i < Math.round(product.rating.rate)
                  ? "text-yellow-400 fill-yellow-400"
                  : "text-gray-300"
              }
            />
          ))}
          <span className="text-gray-600 text-sm">
            {product.rating.rate} ({product.rating.count} отзывов)
          </span>
        </div>

        <div className="text-4xl font-bold text-pink-600">
          ${product.price}
        </div>

        <p className="text-gray-700 leading-relaxed">{product.description}</p>

        <div className="flex gap-4 mt-4">
          <button onClick={() => add(product)} className="flex-1 bg-pink-600 hover:bg-pink-700 text-white py-3 rounded-xl text-lg font-medium shadow-md transition cursor-pointer">
            Add to cart
          </button>
          <button className="flex-1 border-2 border-pink-600 text-pink-600 hover:bg-pink-50 py-3 rounded-xl text-lg font-medium transition cursor-pointer">
            Buy
          </button>
        </div>
      </div>
    </div>
  );
}

