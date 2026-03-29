import React, { useContext, useEffect, useState } from "react";
import { useFormik } from "formik";
import { CartContext } from "../../Context/CartContext";
import { useNavigate, useParams } from "react-router-dom";





export default function Checkout() 
{
  let navigate = useNavigate();
  let { cartId } = useParams();
let { checkOut }= useContext(CartContext)

  const [loading, setLoading] = useState(false);
  
  


  

  async function handleCheckout() {
  setLoading(true);

  let url = window.location.origin;

  let res = await checkOut(cartId, formik.values, url);

  if (res.status === "success") {
    window.location.href = res.session.url;
  }

  setLoading(false);
}

  let formik = useFormik({
    initialValues: {
     
     "details": "123 Main St, Apt 4B",
        "phone": "01223272151",
        "city": "Cairo"
    
    },
   
    onSubmit: handleCheckout,
  });

  return (
    <>
     <section className="min-h-screen bg-white flex items-center justify-center px-4">
      <div className="w-full max-w-lg">
        
        {/* Header */}
        <div className="mb-6 text-center">
          <h1 className="text-3xl font-semibold text-black mb-2">
             Checkout Now
          </h1>
        
        </div>

        {/* Card */}
        <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm">
          <form onSubmit={formik.handleSubmit} className="space-y-6">

            {/* Address */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Address Details
              </label>
              <input
                type="text"
                name="details"
                value={formik.values.details}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                placeholder="Street, building, apartment"
                className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-black transition"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                name="phone"
                value={formik.values.phone}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                placeholder="+20 1xxxxxxxxx"
                className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-black transition"
              />
            </div>

            {/* City */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                City
              </label>
              <input
                type="text"
                name="city"
                value={formik.values.city}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                placeholder="Cairo"
                className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-black transition"
              />
            </div>

            {/* Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full mt-6 rounded-xl bg-black text-white py-3 text-sm font-medium tracking-wide hover:bg-gray-900 transition disabled:opacity-60"
            >
              {loading ? "Processing payment..." : "Pay Now"}
            </button>

          

          </form>
        </div>
      </div>
    </section>
    </>
  );
}
