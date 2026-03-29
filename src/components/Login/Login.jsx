import React, { useContext, useEffect, useState } from "react";
import { useFormik } from "formik";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import * as Yup from "yup";
import { UserContext } from "../../UserContext/UserContext";

export default function Login() 
{
   let {setUserLogin}= useContext(UserContext)
  let navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");


  const validationSchema = Yup.object({
   

    email: Yup.string()
      .trim()
      .email("Invalid email address.")
      .required("Email is required"),

   

    password: Yup.string()
      .matches(
        /^(?=.*[A-Z])(?=.*[0-9]).{8,}$/,
          "Password must contain 8+ chars, 1 uppercase and 1 number."
      )
      .required("Password is required."),

  });

  async function handleLogin(values) {
    setApiError("");
    setSuccessMessage("");
    setLoading(true);

    
        axios.post(
        `https://ecommerce.routemisr.com/api/v1/auth/signin`,
        values
      )
  .then((response) => {
        if (response.data.message === "success") {
            localStorage.setItem('userToken', response.data.token)
          setUserLogin(response.data.token)
          setSuccessMessage("Account created successfully! Redirecting...");
          setLoading(false);
        


          setTimeout(() => {
            navigate("/");
          }, 1500);
        }
      })
      .catch((apiResponse)=>{
          setLoading(false);
        setApiError(apiResponse?.response?.data?.message);

      })


  }

  let formik = useFormik({
    initialValues: {
     
      email: "",
      password: "",
    
    },
    validationSchema: validationSchema,
    onSubmit: handleLogin,
  });

  return (
    <>
      <div className="py-6 max-w-xl mx-auto">
        <h1 className="text-blue-500 text-3xl font-bold mb-5">Login Now</h1>

        {/* 🔹 رسالة خطأ من الـ API */}
        {apiError && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-3">
            {apiError}
          </div>
        )}

        {/* 🔹 رسالة نجاح */}
        {successMessage && (
          <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-3">
            {successMessage}
          </div>
        )}

        <form onSubmit={formik.handleSubmit} className="space-y-6">
          
          {/* Email */}
          <div className="relative z-0 w-full group">
            <input
              onChange={formik.handleChange}
              value={formik.values.email}
              onBlur={formik.handleBlur}
              type="email"
              name="email"
              id="email"
              className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none  focus:outline-none focus:ring-0 focus:border-blue-600 peer"
              placeholder=" "
            />
            <label
              htmlFor="email"
              className="peer-focus:font-medium absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 peer-focus:start-0 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6"
            >
              Enter Your Email:
            </label>
         {formik.errors.email &&  formik.touched.email ?  <div class="p-4 mb-4 text-sm text-red-500 rounded-lg bg-red-50 " role="alert">
              {formik.errors.email}</div>:null}
          </div>

          {/* Password */}
          <div className="relative z-0 w-full group">
            <input
              onChange={formik.handleChange}
              value={formik.values.password}
              onBlur={formik.handleBlur}
              type="password"
              name="password"
              id="password"
              className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none  focus:outline-none focus:ring-0 focus:border-blue-600 peer"
              placeholder=" "
            />
            <label
              htmlFor="password"
              className="peer-focus:font-medium absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 peer-focus:start-0 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6"
            >
              Enter Your Password:
            </label>
          {formik.errors.password &&  formik.touched.password ?  <div class="p-4 mb-4 text-sm text-red-500 rounded-lg bg-red-50 " role="alert">
              {formik.errors.password}</div>:null}
          </div>

       
          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center"
          >
            {loading ? <i class="fas fa-spinner fa-spin"></i>: "Login"}
          </button>
        </form>
      </div>
    </>
  );
}
