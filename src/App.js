import React, { useState } from 'react';
import Header from "./componens/Header";
import Hero from "./componens/Hero";
import Menu from "./componens/Menu";
import Cart from "./componens/Cart";
import "./App.css";


function App() {
  const [cart, setCart] = useState([]);
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const addToCart = (item) => {
    setCart([...cart, item]);
  };

  const checkout = () => {
    alert("Payment coming soon!");
  };

  return (
    <div>
      <Header />
      <Hero />
      <Menu addToCart={addToCart} />
      <Cart cart={cart} total={total} checkout={checkout} />
    
    </div>
  );
};



 
export default App;