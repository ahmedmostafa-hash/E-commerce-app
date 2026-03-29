import React, { useEffect, useState } from 'react';
import Navbar from '../Navbar/Navbar';
import Footer from '../Footer/Footer';
import { Outlet } from 'react-router-dom';
// import Style from "./TemolateName.module.css";

export default function Layout() 
{
    const [counter, setCounter] = useState(0)

    useEffect(()=>{

    },[]);


  return (
    <>
    <Navbar/>

    <div className="container ">
      <Outlet></Outlet>
    </div>

    <Footer/>
     </>
  )
}
