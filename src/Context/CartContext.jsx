import axios from "axios";
import { useState, createContext } from "react";

const headers = {
  token: localStorage.getItem("userToken"),
};

function getCartAPI() {
  return axios
    .get("https://ecommerce.routemisr.com/api/v1/cart", { headers })
    .then((res) => res.data)
    .catch((err) => err.response?.data);
}

function addProductToCartAPI(productId) {
  return axios
    .post("https://ecommerce.routemisr.com/api/v1/cart", { productId }, { headers })
    .then((res) => res.data)
    .catch((err) => err.response?.data);
}

function removeCartItemAPI(productId) {
  return axios
    .delete(`https://ecommerce.routemisr.com/api/v1/cart/${productId}`, { headers })
    .then((res) => res.data)
    .catch((err) => err.response?.data);
}

function updateCartItemAPI(productId, count) {
  return axios
    .put(`https://ecommerce.routemisr.com/api/v1/cart/${productId}`, { count }, { headers })
    .then((res) => res.data)
    .catch((err) => err.response?.data);
}

function checkOutAPI(cartId, shippingAddress, url) {
  return axios
    .post(
      `https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}?url=${url}`,
      { shippingAddress },
      { headers }
    )
    .then((res) => res.data)
    .catch((err) => err.response?.data);
}

export const CartContext = createContext();

export default function CartContextProvider({ children }) {
  const [cartItemsNum, setCartItemsNum] = useState(0);
  const [cartInfo, setCartInfo] = useState(null);

  // جلب الكارت وتحديث الـ state
  function getCart() {
    return getCartAPI().then((res) => {
      setCartItemsNum(res?.data?.products?.length || 0);
      setCartInfo(res?.data);
      return res;
    });
  }

  function addProductToCart(productId) {
    return addProductToCartAPI(productId).then((res) => {
      if (res?.status === "success") {
        // بعد الإضافة، جلب الكارت لتحديث العدد مباشرة
        return getCart().then(() => res);
      }
      return res;
    });
  }

  function removeCartItem(productId) {
    return removeCartItemAPI(productId).then((res) => {
      // بعد الحذف، جلب الكارت لتحديث العدد
      return getCart().then(() => res);
    });
  }

  function updateCartItem(productId, count) {
    return updateCartItemAPI(productId, count).then((res) => {
      // بعد التحديث، جلب الكارت لتحديث العدد
      return getCart().then(() => res);
    });
  }

  return (
    <CartContext.Provider
      value={{
        cartItemsNum,
        cartInfo,
        setCartItemsNum,
        addProductToCart,
        getCart,
        removeCartItem,
        updateCartItem,
        checkOut: checkOutAPI,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
