import React, { useState } from "react";
import { Link } from "react-router-dom";
import style from "./Navbar.module.css";
import Cartfirst from "../Cartsection/Cartfirst";

const Navbar = () => {
  const [toggle, setToggle] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <>
      <nav className={style.navbar}>
        <div className={style.nav_right}>
          <p>M. Benish</p>
        </div>

        <div className={style.nav_center}>
          <Link to="/shop">Shop All</Link>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
        </div>

        <div className={style.nav_left}>
          <Link to="/login">Login</Link>

          <button onClick={() => setCartOpen(true)} className={style.cartBtn}>
            Cart
          </button>
        </div>

        <div className={style.menu_icon} onClick={() => setToggle(!toggle)}>
          ☰
        </div>

        <div className={`${style.mobile_menu} ${toggle ? style.active : ""}`}>
          <Link to="/shop" onClick={() => setToggle(false)}>
            Shop All
          </Link>
          <Link to="/" onClick={() => setToggle(false)}>
            Home
          </Link>
          <Link to="/about" onClick={() => setToggle(false)}>
            About
          </Link>
          <Link to="/login" onClick={() => setToggle(false)}>
            Login
          </Link>

          <button
            onClick={() => {
              setCartOpen(true);
              setToggle(false);
            }}
            className={style.cartBtn}
          >
            Cart
          </button>
        </div>
      </nav>

      {cartOpen && <Cartfirst onClose={() => setCartOpen(false)} />}
    </>
  );
};

export default Navbar;
