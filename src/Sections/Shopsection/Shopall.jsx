import React, { useState } from "react";
import style from "../Shopsection/Shopall.module.css";
import product1 from "../../assets/All Peoducts-1.avif";
import product2 from "../../assets/All Peoducts-2.avif";
import product3 from "../../assets/All Peoducts-3.avif";
import product4 from "../../assets/All Peoducts-4.avif";
import product5 from "../../assets/All Peoducts-5.avif";
import product6 from "../../assets/All Peoducts-6.avif";
import product7 from "../../assets/All Peoducts-7.avif";
import product8 from "../../assets/All Peoducts-8.avif";
import product9 from "../../assets/All Peoducts-9.avif";
import { FiChevronRight } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

const allProducts = [
  {
    id: 1,
    image: product1,
    name: "Abstract Wall Clock",
    price: 90,
    category: "Wall Clocks",
  },
  {
    id: 2,
    image: product2,
    name: "Antique Wall Clock",
    price: 150,
    category: "Vintage Clocks",
  },
  {
    id: 3,
    image: product3,
    name: "Rustic Wall Clock",
    price: 100,
    category: "Wall Clocks",
  },
  {
    id: 4,
    image: product4,
    name: "Roman Numeral Clock",
    price: 70,
    category: "Vintage Clocks",
  },
  {
    id: 5,
    image: product5,
    name: "Geometric Desk Clock",
    price: 60,
    category: "Modern Clocks",
  },
  {
    id: 6,
    image: product6,
    name: "Brass Pendulum Clock",
    price: 200,
    category: "Vintage Clocks",
  },
  {
    id: 7,
    image: product7,
    name: "Elegant Floor Clock",
    price: 300,
    category: "Modern Clocks",
  },
  {
    id: 8,
    image: product8,
    name: "Floral Table Clock",
    price: 120,
    category: "Modern Clocks",
  },
  {
    id: 9,
    image: product9,
    name: "Minimalist Wall Clock",
    price: 80,
    category: "Wall Clocks",
  },
];

const Shopall = () => {
  const navigate = useNavigate();

  const [category, setCategory] = useState("All Products");
  const [maxPrice, setMaxPrice] = useState(300);
  const [sortBy, setSortBy] = useState("default");

  let filteredProducts = allProducts;

  if (category !== "All Products") {
    filteredProducts = filteredProducts.filter(
      (product) => product.category === category,
    );
  }

  filteredProducts = filteredProducts.filter(
    (product) => product.price <= maxPrice,
  );

  if (sortBy === "low") {
    filteredProducts = [...filteredProducts].sort((a, b) => a.price - b.price);
  }
  if (sortBy === "high") {
    filteredProducts = [...filteredProducts].sort((a, b) => b.price - a.price);
  }
  if (sortBy === "az") {
    filteredProducts = [...filteredProducts].sort((a, b) =>
      a.name.localeCompare(b.name),
    );
  }
  if (sortBy === "za") {
    filteredProducts = [...filteredProducts].sort((a, b) =>
      b.name.localeCompare(a.name),
    );
  }

  return (
    <div className={style.container}>
      <div className={style.topsec}>
        <p className={style.topsectxt}>
          <span>Home</span>
          <FiChevronRight />
          <span>Products</span>
        </p>
      </div>

      <div className={style.products_page}>
        <div className={style.sidebar}>
          <p className={style.side}>Browse by</p>
          <hr className={style.divider} />

          <p
            className={category === "All Products" ? style.active : ""}
            onClick={() => setCategory("All Products")}
            style={{ cursor: "pointer" }}
          >
            All Products
          </p>
          <p
            className={category === "Modern Clocks" ? style.active : ""}
            onClick={() => setCategory("Modern Clocks")}
            style={{ cursor: "pointer" }}
          >
            Modern Clocks
          </p>
          <p
            className={category === "Vintage Clocks" ? style.active : ""}
            onClick={() => setCategory("Vintage Clocks")}
            style={{ cursor: "pointer" }}
          >
            Vintage Clocks
          </p>
          <p
            className={category === "Wall Clocks" ? style.active : ""}
            onClick={() => setCategory("Wall Clocks")}
            style={{ cursor: "pointer" }}
          >
            Wall Clocks
          </p>

          <br />

          <p className={style.side}>Filter by</p>
          <hr className={style.divider} />

          <div className={style.filterBox}>
            <p>Price</p>

            <input
              type="range"
              min="60"
              max="300"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              style={{ width: "100%" }}
            />

            <div className={style.priceRange}>
              <span>$60</span>
              <span>${maxPrice}</span>
            </div>
          </div>
        </div>

        <div className={style.right}>
          <p className={style.title}>{category}</p>
          <p className={style.desc}>
            This is your category description. It's a great place to tell
            customers what this category is about, connect with your audience
            and draw attention to your products.
          </p>

          <div className={style.topbar}>
            <p>{filteredProducts.length} products</p>

            <div className={style.sort}>
              <label>Sort by: </label>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="default">Recommended</option>
                <option value="low">Low to High</option>
                <option value="high">High to Low</option>
                <option value="az">Name A-Z</option>
                <option value="za">Name Z-A</option>
              </select>
            </div>
          </div>

          <div className={style.products_grid}>
            {filteredProducts.length === 0 && (
              <p style={{ color: "#888" }}>
                No products found. Try changing the filter.
              </p>
            )}

            {filteredProducts.map((item) => (
              <div
                className={style.card}
                key={item.id}
                onClick={() => navigate(`/Products/${item.id}`)}
              >
                <img src={item.image} alt={item.name} className={style.img} />
                <div className={style.details}>
                  <p>{item.name}</p>
                  <p>$ {item.price}.00</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Shopall;
