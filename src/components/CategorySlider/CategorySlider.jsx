import React, { useEffect, useState } from "react";
import axios from "axios";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { PropagateLoader } from "react-spinners";

export default function CategorySlider() {
  const [categories, setCategories] = useState([]);

  const settings = {
    dots: false,
    infinite: true,
    speed: 600,
    slidesToShow: 4,
    slidesToScroll: 3,
    autoplay: true,
    autoplaySpeed: 2500,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 3 } },
      { breakpoint: 768, settings: { slidesToShow: 2 } },
      { breakpoint: 480, settings: { slidesToShow: 1 } },
    ],
  };

  function getCategories() {
    axios
      .get("https://ecommerce.routemisr.com/api/v1/categories")
      .then(({ data }) => setCategories(data.data))
      .catch(() => {});
  }

  useEffect(() => {
    getCategories();
  }, []);

  if (!categories.length) {
    return (
      <div className="flex justify-center items-center py-16">
        <PropagateLoader color="#6366f1" />
      </div>
    );
  }

  return (
    <section className="bg-white py-12 px-4 md:px-12">
      <h2 className="text-2xl md:text-3xl font-bold mb-8 text-gray-900 text-center">
        Shop by Category
      </h2>

      <Slider {...settings}>
        {categories.map((category) => (
          <div key={category._id} className="px-3">
            <div className="bg-gray-50 rounded-3xl shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col items-center p-5 cursor-pointer hover:scale-105">
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-52 object-cover rounded-2xl mb-4"
              />
              <h3 className="text-lg md:text-xl font-semibold text-gray-800">
                {category.name}
              </h3>
            </div>
          </div>
        ))}
      </Slider>
    </section>
  );
}
