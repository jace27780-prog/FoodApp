import React from 'react';

const Header = () => {
  return (
    <div className="header">
     
      <div className="navbar">
        {/* <div className="nav-logo">TastyBites</div> */}
        <div className="nav-links">
          <li><a href="#menu" className="Menu-btn">Menu</a></li>
          <li><a href="#cart" className="Cart-btn">Cart</a></li>
          
          <li><a href="#menu" className="view-menu-btn">View Menu</a></li>
        </div>
      </div>
    </div>
  );
};
export default Header;