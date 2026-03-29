import axios from "axios";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import Slider from "react-slick";
import { PropagateLoader } from "react-spinners";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useContext } from "react";
import { CartContext } from "../../Context/CartContext";
import { toast } from "react-hot-toast";

export default function ProductDetails() {
  const { id } = useParams();

  const sliderSettings = {
    dots: true,
    fade: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    waitForAnimate: false,
  };

  let { addProductToCart } = useContext(CartContext);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["productDetails", id],
    queryFn: () =>
      axios.get(`https://ecommerce.routemisr.com/api/v1/products/${id}`),
  });

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-[70vh]">
        <PropagateLoader color="black" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex justify-center items-center h-[70vh] text-red-500">
        Error loading product
      </div>
    );
  }

  const productDetails = data.data.data;

  const images =
    productDetails.images?.length > 0
      ? productDetails.images
      : [productDetails.imageCover];

  async function addToCart(id) {
    let res = await addProductToCart(id);
    if (res.status === "success") {
      toast.success(res.message);
    } else {
      toast.error("Failed to add to cart");
    }
  }

  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">

       {/* Image */}
<div className="rounded-2xl border border-gray-100 bg-white shadow-sm overflow-hidden">
  <Slider {...sliderSettings}>
    {images.map((img, index) => (
      <div key={index}>
        <div className="flex items-center justify-center h-[420px] bg-gray-50">
        <img
  src={img}
  alt={productDetails.title}
  className="h-full w-full object-contain transition-transform duration-300 scale-100 hover:scale-110"
/>
        </div>
      </div>
    ))}
  </Slider>
</div>


        {/* Content */}
        <div className="flex flex-col space-y-6">
          <span className="text-xs font-medium uppercase tracking-wide text-gray-400">
            {productDetails.category?.name}
          </span>

          <h1 className="text-3xl md:text-4xl font-semibold text-gray-900">
            {productDetails.title}
          </h1>

          <p className="text-gray-600 leading-relaxed">
            {productDetails.description}
          </p>

          <div className="text-3xl font-semibold text-gray-900">
            ${productDetails.price}
          </div>

          {/* Quantity */}
          <div className="flex items-center gap-4 pt-2">
            <button className="w-10 h-10 rounded-lg border border-gray-200 hover:bg-gray-100 transition">
              −
            </button>
            <span className="text-lg font-medium">1</span>
            <button className="w-10 h-10 rounded-lg border border-gray-200 hover:bg-gray-100 transition">
              +
            </button>
          </div>

          {/* Action */}
         <button
  onClick={() => addToCart(productDetails.id)}
  className="mt-6 w-full rounded-xl py-3 text-sm font-medium border border-gray-200 text-white bg-black"
>
  Add to cart
</button>

        </div>
      </div>
    </section>
  );
}
