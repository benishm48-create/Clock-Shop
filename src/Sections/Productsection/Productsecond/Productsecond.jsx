import { useState } from "react";
import style from "../Productsecond/Productsecond.module.css";

import product1 from "../../../assets/All Peoducts-1.avif";
import product2 from "../../../assets/All Peoducts-2.avif";
import product3 from "../../../assets/All Peoducts-3.avif";
import product4 from "../../../assets/All Peoducts-4.avif";
import product5 from "../../../assets/All Peoducts-5.avif";
import product6 from "../../../assets/All Peoducts-6.avif";
import product7 from "../../../assets/All Peoducts-7.avif";
import product8 from "../../../assets/All Peoducts-8.avif";
import product9 from "../../../assets/All Peoducts-9.avif";

import { FaFacebook } from "react-icons/fa6";
import { FaPinterest } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaMinus } from "react-icons/fa6";
import { FaPlus } from "react-icons/fa6";

import { useNavigate, useParams } from "react-router-dom";

const Productsecond = () => {
  const [count, setCount] = useState(1);
  const [color, setColor] = useState("");

  const navigate = useNavigate();
  const { id } = useParams();

  const products = [
    {
      id: 1,
      image: product1,
      name: "Abstract Wall Clock",
      price: 90,
      detail: "A contemporary wall clock featuring a unique abstract design.",
    },

    {
      id: 2,
      image: product2,
      name: "Antique Wall Clock",
      price: 150,
      detail: "Elegant antique style wall clock for classic interiors.",
    },

    {
      id: 3,
      image: product3,
      name: "Rustic Wall Clock",
      price: 100,
      detail: "Rustic wooden wall clock with modern finishing.",
    },

    {
      id: 4,
      image: product4,
      name: "Roman Numeral Clock",
      price: 70,
      detail: "Roman numeral design clock with vintage look.",
    },

    {
      id: 5,
      image: product5,
      name: "Geometric Desk Clock",
      price: 60,
      detail: "Modern geometric desk clock for workspace decoration.",
    },

    {
      id: 6,
      image: product6,
      name: "Brass Pendulum Clock",
      price: 200,
      detail: "Luxury brass pendulum clock with premium design.",
    },

    {
      id: 7,
      image: product7,
      name: "Elegant Floor Clock",
      price: 300,
      detail: "Elegant floor clock suitable for luxury interiors.",
    },

    {
      id: 8,
      image: product8,
      name: "Floral Table Clock",
      price: 120,
      detail: "Floral table clock with artistic handcrafted style.",
    },

    {
      id: 9,
      image: product9,
      name: "Minimalist Wall Clock",
      price: 80,
      detail: "Minimal wall clock with clean and modern appearance.",
    },
  ];

  const singleProduct = products.find((p) => p.id === Number(id));

  if (!singleProduct) {
    return <h1>Product Not Found</h1>;
  }

  const handleAddToCart = () => {
    const cartItem = {
      id: singleProduct.id,
      name: singleProduct.name,
      price: singleProduct.price,
      quantity: count,
      color: color,
      image: singleProduct.image,
    };

    const existingCart = JSON.parse(localStorage.getItem("cart")) || [];

    existingCart.push(cartItem);

    localStorage.setItem("cart", JSON.stringify(existingCart));

    navigate("/cart");
  };

  return (
    <div className={style.main_div}>
      <p className={style.span}>
        <span
          className={style.home_link}
          onClick={() => navigate("/")}
          style={{ cursor: "pointer" }}
        >
          Home
        </span>

        {" / "}

        <span className={style.name}>{singleProduct.name}</span>
      </p>

      <div className={style.div}>
        <div className={style.Product_div}>
          <img
            className={style.product1}
            src={singleProduct.image}
            alt={singleProduct.name}
          />

          <p className={style.product_detail}>{singleProduct.detail}</p>
        </div>

        <div className={style.product_side}>
          <p className={style.product_name}>{singleProduct.name}</p>

          <p className={style.product_price}>${singleProduct.price}.00</p>

          <div className={style.option}>
            <label>Color *</label>

            <select
              className={style.select}
              value={color}
              onChange={(e) => setColor(e.target.value)}
            >
              <option value="">Select</option>
              <option value="Black">Black</option>
              <option value="White">White</option>
              <option value="Brown">Brown</option>
            </select>
          </div>

          <div>
            <label>Quantity *</label>

            <p className={style.count}>
              <span>
                <button
                  onClick={() => setCount((prev) => Math.max(1, prev - 1))}
                >
                  <FaMinus />
                </button>
              </span>

              {count}

              <span>
                <button onClick={() => setCount((prev) => prev + 1)}>
                  <FaPlus />
                </button>
              </span>
            </p>
          </div>

          <div className={style.btn}>
            <button className={style.button} onClick={handleAddToCart}>
              Add To Cart
            </button>
          </div>

          <div className={style.icons}>
            <span>
              <FaFacebook />
            </span>

            <span>
              <FaPinterest />
            </span>

            <span>
              <FaWhatsapp />
            </span>

            <span>
              <FaXTwitter />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Productsecond;
