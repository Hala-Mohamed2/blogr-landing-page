'use client'
import { useState } from "react";
import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import NavMop from "./components/NavMop/NavMop";
import Blogr from "./components/Blogr/Blogr";
import Lap from "./components/Lap/Lap";
import Footer from "./components/Footer/Footer";


export default function Home() {

  const [show , setShow] = useState(false);
  const [showConnect , setShowConnect] = useState(false);

  return (
    <div>
      <Header 
      setShow={setShow} 
      show={show}
      showConnect={showConnect}
      setShowConnect={setShowConnect}
      />

      <Hero/>

      {show && 
        <NavMop 
        showConnect={showConnect}
        setShowConnect={setShowConnect}
        />
      }

      <Blogr/>
      <Lap/>
      <Footer/>
    </div>
  );
}
