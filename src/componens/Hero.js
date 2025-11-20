import React from 'react';
import heroBg from "../assets/images/hero-bg.webp";

const Hero = () => {
  return (
    <div className="hero"
    style={{
        backgroundImage: `url(${heroBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
    }}>
      <h1 className="hero-text">Welcome to TastyBites</h1>
      <p>Your favorite food delivery service</p>
    </div>
  );
};

export default Hero;