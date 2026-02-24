import React from "react";
import Hero from "./Hero";
import Brokerage from "./Brokerage";
import Openaccount from '../Openaccount';
import Footer from "../Footer";

function Pricing() {
  return (
    <>
      <Hero />
      <Openaccount />
      <Brokerage />
      <Footer/>
    </>
  );
}

export default Pricing;