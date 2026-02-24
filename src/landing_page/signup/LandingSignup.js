// src/landing/Signup.js
// LandingSignUp.js
import React, { useState } from "react";
import Navbar from "../Navbar";
import Signup from "./Signup";
import Login from "./login";

const LandingSignUp = () => {
  const [isSignup, setIsSignup] = useState(true); // true = show signup, false = login

  return (
    <>
      <Navbar />
      {isSignup ? <Signup /> : <Login />}
      <p
        onClick={() => setIsSignup(!isSignup)}
        style={{ cursor: "pointer", textAlign: "center", color: "blue" }}
      >
        {isSignup ? "Already have an account? Login" : "Don't have an account? Signup"}
      </p>
    </>
  );
};

export default LandingSignUp;