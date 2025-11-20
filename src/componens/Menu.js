import React from 'react';
import burgerImg from '../assets/images/cheese-burger-7323672_640.webp';
import pizzaImg from '../assets/images/pizza-2446700_640.webp';
import spaghettiImg from '../assets/images/spaghetti-787048_640.webp';
import Tacos from '../assets/images/taco-7623097_640_1.webp';

const Menu = ({ addToCart }) => {
    const items = [
        { name: "Cheeseburger", price: 25, img: burgerImg },
         { name: "Margherita Pizza", price: 20, img: pizzaImg },
        { name: "Spaghetti Bolognese", price: 30, img: spaghettiImg },
        { name: "Tacos", price: 2, img: Tacos},
        { name: "Cheeseburger", price: 25, img: burgerImg },
        { name: "Cheeseburger", price: 25, img: burgerImg },
         { name: "Spaghetti Bolognese", price: 30, img: spaghettiImg },
          { name: "Tacos", price: 2, img: Tacos},
          { name: "Margherita Pizza", price: 20, img: pizzaImg },
          { name: "Tacos", price: 2, img: Tacos},
           { name: "Spaghetti Bolognese", price: 30, img: spaghettiImg },
            { name: "Margherita Pizza", price: 20, img: pizzaImg },

    ];

  return (
    <div id="menu" className="menu">
        <h2>Our Menu</h2>
        <div className="menu-items">
            {items.map((item, index) => (
                <div className="item" key={index}>
                    <img src={item.img} alt={item.name} className="food-img" />
                    <h3>{item.name}</h3>
                    <p>${item.price}</p>
                    <button onClick={() => addToCart(item)}>Add to Cart</button>
                </div>
            ))}
        </div>
    </div>
  );
};

export default Menu;