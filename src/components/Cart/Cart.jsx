import React, { useContext, useEffect, useState } from "react";
import { CartContext } from "../../Context/CartContext";
import { PropagateLoader } from "react-spinners";
import { useNavigate } from "react-router-dom";

export default function Cart() {
  const { setCartItemsNum, getCart, removeCartItem, updateCartItem } = useContext(CartContext);
  const [cartInfo, setCartInfo] = useState(null);
  const [cartId, setCartId] = useState(null);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    getCartInfo();
  }, []);

  function getCartInfo() {
    getCart().then((res) => {
      setCartInfo(res?.data);
      setCartId(res?.data?._id);
      setCartItemsNum(res?.data?.products?.length || 0);
      setLoading(false);
    });
  }

  function removeItem(id) {
    removeCartItem(id).then((res) => {
      setCartInfo(res?.data);
      setCartId(res?.data?._id);
      setCartItemsNum(res?.data?.products?.length || 0);
    });
  }

  function updateItem(id, count) {
    if (count < 1) return;
    updateCartItem(id, count).then((res) => {
      setCartInfo(res?.data);
      setCartId(res?.data?._id);
      setCartItemsNum(res?.data?.products?.length || 0);
    });
  }

  function goToCheckout() {
    if (!cartId) return;
    navigate(`/checkout/${cartId}`);
  }

  if (loading) {
    return (
      <div className="h-[70vh] flex items-center justify-center">
        <PropagateLoader color="#111827" />
      </div>
    );
  }

  if (!cartInfo?.products?.length) {
    return (
      <div className="h-[60vh] flex items-center justify-center text-gray-400 text-lg">
        Your cart is empty
      </div>
    );
  }

  return (
    <section className="bg-gray-50 min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-6">
        <h1 className="text-4xl font-bold text-gray-900 mb-12">Your Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-6">
            {cartInfo.products.map((item) => (
              <div key={item._id} className="bg-white rounded-3xl shadow-sm border border-gray-200 flex flex-col md:flex-row items-center md:items-start p-6 transition hover:shadow-lg hover:scale-[1.02]">
                <img src={item.product.imageCover} alt={item.product.title} className="w-32 h-32 object-cover rounded-xl bg-gray-50 mb-4 md:mb-0 md:mr-6"/>
                <div className="flex-1 w-full flex flex-col justify-between">
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4 gap-4">
                    <h3 className="font-semibold text-gray-900 text-lg">{item.product.title}</h3>
                    <button onClick={() => removeItem(item.product._id)} className="text-red-500 hover:text-red-600 font-medium transition">Remove</button>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div className="flex items-center gap-2">
                      <button onClick={() => updateItem(item.product._id, item.count -1)} className="w-9 h-9 flex items-center justify-center border border-gray-300 rounded-md hover:bg-gray-100 transition">-</button>
                      <span className="px-4 py-1 font-medium text-gray-900">{item.count}</span>
                      <button onClick={() => updateItem(item.product._id, item.count +1)} className="w-9 h-9 flex items-center justify-center border border-gray-300 rounded-md hover:bg-gray-100 transition">+</button>
                    </div>
                    <p className="font-semibold text-gray-900 text-lg">${item.price}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-3xl border border-gray-200 shadow-lg p-8 flex flex-col justify-between h-fit space-y-6">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Order Summary</h2>
            <div className="flex flex-col gap-4">
              <div className="flex justify-between items-center p-3 rounded-lg hover:bg-gray-50 transition">
                <span className="text-gray-600">Total Items</span>
                <span className="font-medium text-gray-900">{cartInfo.products.length}</span>
              </div>
              <div className="flex justify-between items-center p-3 rounded-lg hover:bg-gray-50 transition">
                <span className="text-gray-600">Total Price</span>
                <span className="font-medium text-gray-900">${cartInfo.totalCartPrice}</span>
              </div>
              <div className="flex justify-between items-center p-3 rounded-lg hover:bg-gray-50 transition">
                <span className="text-gray-600">Shipping</span>
                <span className="font-medium text-gray-900">Free</span>
              </div>
            </div>

            <div className="flex justify-between items-center mt-4 p-4 bg-gray-50 rounded-2xl border-t border-gray-200 text-lg font-semibold text-gray-900">
              <span>Subtotal</span>
              <span>${cartInfo.totalCartPrice}</span>
            </div>

            <button onClick={goToCheckout} className="mt-6 w-full rounded-2xl bg-gray-900 text-white py-3 text-base font-semibold hover:bg-black transition-all duration-200">Checkout</button>
          </div>
        </div>
      </div>
    </section>
  );
}
