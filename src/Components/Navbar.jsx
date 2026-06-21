

// import React from "react";
// import { Link } from "react-router-dom";

// import "./Navbar.css";
// import { FaSearch, FaUser, FaHeart, FaShoppingBag } from "react-icons/fa";

// const Navbar = () => {
//   return (
//     <header className="navbar">
      
//       {/* Logo */}
//       <h1 className="logo">D-Mart.com</h1>

//       {/* Menu */}
//  <nav className="nav-links">
//   <ul>
//     <li><Link to="/">Home ▾</Link></li>
//     <li><Link to="/shop">Shop ▾</Link></li>
//     <li><Link to="/collection">Collection</Link></li>
//     <li><Link to="/pages">Pages ▾</Link></li>
//     <li><Link to="/blog">Blog ▾</Link></li>
//     <li><Link to="/contact">Contact Us</Link></li>
//   </ul>
// </nav>

//       {/* Icons */}
//       <div className="nav-icons">
//         <FaSearch />
//         <FaUser />
//         <div className="icon">
//           <FaHeart />
//           <span>0</span>
//         </div>
//         <div className="icon">
//           <FaShoppingBag />
//           <span>0</span>
//         </div>
//       </div>

//     </header>
//   );
// };

// export default Navbar;

import React from "react";
import "./Navbar.css";
import { FaSearch, FaUser, FaHeart, FaShoppingBag } from "react-icons/fa";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <header className="navbar">
      
      <div className="logo">D-Mart.com</div>

      <nav className="nav-links">
        <ul>

          {/* HOME */}
          <li className="dropdown">
            <Link to="/">Home ▾</Link>

            <div className="dropdown-menu mega">
              <div>
                <h4>HOME GROUP ONE</h4>
                <p><Link to="#">Home Fashion</Link></p>
                <p><Link to="#">Home Fashion Two</Link></p>
                <p><Link to="#">Home Electronics</Link></p>
              </div>

              <div>
                <h4>HOME GROUP TWO</h4>
                <p><Link to="#">Home Furniture</Link></p>
                <p><Link to="#">Home Decor</Link></p>
              </div>

              <div>
                <h4>HOME GROUP THREE</h4>
                <p><Link to="#">Home Grid Banner</Link></p>
                <p><Link to="#">Home Auto Parts</Link></p>
              </div>
            </div>
          </li>

          {/* SHOP */}
          <li className="dropdown">
            <Link to="/shop">Shop ▾</Link>

            <div className="dropdown-menu">
              <p><Link to="#">Shop Layout 1</Link></p>
              <p><Link to="#">Shop Layout 2</Link></p>
            </div>
          </li>

          {/* COLLECTION */}
          <li>
            <Link to="/collection">Collection</Link>
          </li>

          {/* PAGES */}
          <li className="dropdown">
            <Link to="/pages">Pages ▾</Link>

            <div className="dropdown-menu">
              <p><Link to="/cart">Cart</Link></p>
              <p><Link to="/checkout">Checkout</Link></p>
              <p><Link to="/wishlist">Wishlist</Link></p>
              <p><Link to="/login">Login</Link></p>
            </div>
          </li>

          {/* BLOG */}
          <li className="dropdown">
            <Link to="/blog">Blog ▾</Link>

            <div className="dropdown-menu">
              <p><Link to="#">Blog Standard</Link></p>
              <p><Link to="#">Blog No Sidebar</Link></p>
            </div>
          </li>

          <li>
            <Link to="/contact">Contact Us</Link>
          </li>

        </ul>
      </nav>

      {/* ICONS */}
      <div className="nav-icons">
        <FaSearch />

        <Link to="/login">
          <FaUser />
        </Link>

        <div className="icon">
          <Link to="/wishlist">
            <FaHeart />
          </Link>
          <span>0</span>
        </div>

        <div className="icon">
          <Link to="/cart">
            <FaShoppingBag />
          </Link>
          <span>0</span>
        </div>
      </div>

    </header>
  );
};

export default Navbar;