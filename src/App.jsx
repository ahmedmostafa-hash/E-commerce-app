import { useState } from "react";
import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Layout from "./components/Layout/Layout";
import Home from "./components/Home/Home";
import Products from "./components/Products/Products";
import Cart from "./components/Cart/Cart";
import Brands from "./components/Brands/Brands";
import Categories from "./components/Categories/Categories";
import Login from "./components/Login/Login";
import Register from "./components/Register/Register";
import Notfound from "./components/Notfound/Notfound";

import { CounterContextProvider } from "./Context/CounterContext";
import { UserContextProvider } from "./UserContext/UserContext";
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";
import ProductDetails from "./components/ProductDetails/ProductDetails";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query"

import CartContextProvider from "./Context/CartContext";
import { Toaster } from "react-hot-toast";
import Checkout from "./components/Checkout/Checkout";
import Orders from "./components/orders/orders";

  let query= new QueryClient();

function App() {
  let router = createBrowserRouter([
    {
      path: "",
      element: <Layout />,
      children: [
        { index: true, element: <ProtectedRoute><Home /></ProtectedRoute> },
        { path: "categories", element:<ProtectedRoute><Categories /></ProtectedRoute>  },
        { path: "cart", element:<ProtectedRoute> <Cart /> </ProtectedRoute>},
        { path: "brands", element: <ProtectedRoute><Brands /></ProtectedRoute>  },
        { path: "products", element: <ProtectedRoute><Products /></ProtectedRoute>  },
        { path: "checkout/:cartId", element: <ProtectedRoute><Checkout /></ProtectedRoute>  }, 
        { path: "allorders", element: <ProtectedRoute><Orders /></ProtectedRoute>  }, 
        { path: "productdetails/:id", element:<ProtectedRoute><ProductDetails /></ProtectedRoute>  },
        { path: "login", element: <Login /> },
        { path: "register", element: <Register /> },
        { path: "*", element: <Notfound /> },
      ],
    },
  ]);

  return ( <QueryClientProvider client={query}> 
  <UserContextProvider>
      <CounterContextProvider>
        <CartContextProvider>
            <RouterProvider router={router} />
         <Toaster/>

        </CartContextProvider> 
      
      </CounterContextProvider>
    </UserContextProvider>
    </QueryClientProvider>
   
  );
}

export default App;
