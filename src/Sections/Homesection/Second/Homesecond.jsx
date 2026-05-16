import React, { useRef } from "react";
import style from "../../Homesection/Second/Homesecond.module.css";
import product1 from "../../../assets/All Peoducts-1.avif";
import product2 from "../../../assets/All Peoducts-2.avif";
import product3 from "../../../assets/All Peoducts-3.avif";
import product4 from "../../../assets/All Peoducts-4.avif";
import product5 from "../../../assets/All Peoducts-5.avif";
import product6 from "../../../assets/All Peoducts-6.avif";
import product7 from "../../../assets/All Peoducts-7.avif";
import product8 from "../../../assets/All Peoducts-8.avif";
import product9 from "../../../assets/All Peoducts-9.avif";
import { IoIosArrowBack } from "react-icons/io";
import { IoIosArrowForward } from "react-icons/io";
import { useNavigate } from "react-router-dom";

const Homesecond = () => {
  const navigate = useNavigate();

  const sliderRef = useRef();

  const products = [
    {
      id: 1,
      image: product1,
      name: "Abstract Wall Clock",
      price: "$ 90.00",
    },
    {
      id: 2,
      image: product2,
      name: "Antique Wall clock",
      price: "$ 150.00",
    },
    {
      id: 3,
      image: product3,
      name: "Rustic Wall Clock",
      price: "$ 100.00",
    },
    {
      id: 4,
      image: product4,
      name: "Roman Numeral Clock",
      price: "$ 70.00",
    },
    {
      id: 5,
      image: product5,
      name: "Geometric Desk Clock",
      price: "$ 60.00",
    },
    {
      id: 6,
      image: product6,
      name: "Brass Pendulum Clock",
      price: "$ 200.00",
    },
    {
      id: 7,
      image: product7,
      name: "Elegant Floor Clock",
      price: "$ 300.00",
    },
    {
      id: 8,
      image: product8,
      name: "Floral Table Clock",
      price: "$ 120.00",
    },
    {
      id: 9,
      image: product9,
      name: "minimalist Wall Clock",
      price: "$ 80.00",
    },
  ];

  const nextSlide = () => {
    sliderRef.current.scrollLeft += 300;
  };

  const prevSlide = () => {
    sliderRef.current.scrollLeft -= 300;
  };

  return (
    <div className={style.homesecond_div}>
      <p className={style.product_title}>All Products</p>

      <div className={style.buttons}>
        <button onClick={prevSlide}>
          <IoIosArrowBack />
        </button>
        <button onClick={nextSlide}>
          <IoIosArrowForward />
        </button>
      </div>

      <div className={style.slider} ref={sliderRef}>
        {products.map((p) => (
          <div
            className={style.products_row}
            key={p.id}
            onClick={() => navigate(`/Products/${p.id}`)}
          >
            <div className={style.product_hover}>
              <img className={style.product_image} src={p.image} alt={p.name} />

              <div className={style.quick_view}>Quick View</div>
            </div>

            <p className={style.product_name}>{p.name}</p>

            <p className={style.product_price}>{p.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Homesecond;
