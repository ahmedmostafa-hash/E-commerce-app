import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { useQuery } from "@tanstack/react-query";
import { useContext } from "react";
import { CartContext } from "../../Context/CartContext";
import toast from "react-hot-toast";
import { ClipLoader, PropagateLoader } from "react-spinners";

export default function RecentProducts() {
  const { addProductToCart } = useContext(CartContext);
  const [loadingId, setLoadingId] = useState(null);

  function getRecent() {
    return axios.get(
      "https://ecommerce.routemisr.com/api/v1/products?limit=12"
    );
  }

  const { data, isLoading } = useQuery({
    queryKey: ["recentProducts"],
    queryFn: getRecent,
  });

  async function addToCart(id) {
    setLoadingId(id);
    let res = await addProductToCart(id);

    if (res?.status === "success") {
      toast.success(res.message);
    } else {
      toast.error("Failed to add to cart");
    }

    setLoadingId(null);
  }

if (isLoading) {
  return (
    <div className="flex justify-center items-center h-[70vh]">
      <PropagateLoader color="black" />
    </div>
  );
}

  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <h2 className="text-3xl md:text-4xl font-semibold text-center mb-14 text-gray-900">
        Recent Products
      </h2>

      <div className="grid gap-10 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {data.data.data.map((product) => (
          <div
            key={product.id}
            className="group rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-xl transition-all"
          >
            {/* Image */}
            <Link to={`/productdetails/${product.id}`}>
              <div className="relative h-60 bg-gray-50 rounded-t-2xl flex items-center justify-center">
                <img
                  src={product.imageCover}
                  alt={product.title}
                  className="h-44 object-contain transition-transform duration-300 group-hover:scale-105"
                />

                {/* Category */}
                <span className="absolute top-3 left-3 text-xs px-3 py-1 rounded-full bg-black text-white">
                  {product.category?.name}
                </span>
              </div>

              {/* Content */}
              <div className="px-5 pt-4 space-y-2">
                <h3 className="text-sm font-medium text-gray-800 line-clamp-1">
                  {product.title}
                </h3>

                {/* Rating */}
                <div className="flex items-center gap-1 text-yellow-400 text-sm">
                  ★★★★☆
                </div>

                <p className="text-lg font-semibold text-gray-900">
                  ${product.price}
                </p>

                <p className="text-xs text-green-600 font-medium">
                  In Stock
                </p>
              </div>
            </Link>

            {/* Action */}
            <div className="px-5 pb-5 pt-4">
             <button
  disabled={loadingId === product.id}
  onClick={() => addToCart(product.id)}
  className={`w-full rounded-xl py-2 text-sm font-medium transition
  ${
    loadingId === product.id
      ? " cursor-not-allowed"
      : "border border-gray-200 text-gray-800 hover:bg-gray-900 hover:text-white"
  }`}
>
  {loadingId === product.id ? (
    <div className="flex justify-center fas fa-spinner fa-spin">
    
    </div>
  ) : (
    "Add to cart"
  )}
</button>

            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
