import React, { useEffect, useState } from "react";
import style from "../Cartsection/cartfirst.module.css";
import { MdOutlineCancel, MdLock, MdLocalOffer } from "react-icons/md";
import { FaMinus, FaPlus } from "react-icons/fa6";
import { RiDeleteBin6Line } from "react-icons/ri";

const Cartfirst = ({ onClose }) => {
  const [cartItems, setCartItems] = useState([]);
  const [promoCode, setPromoCode] = useState("");

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("cart") || "[]");
    setCartItems(stored);
  }, []);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  const saveCart = (updatedCart) => {
    setCartItems(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const increaseQty = (index) => {
    const updated = [...cartItems];
    updated[index].quantity += 1;
    saveCart(updated);
  };

  const decreaseQty = (index) => {
    const updated = [...cartItems];
    if (updated[index].quantity > 1) {
      updated[index].quantity -= 1;
      saveCart(updated);
    }
  };

  const removeItem = (index) => {
    const updated = cartItems.filter((_, i) => i !== index);
    saveCart(updated);
  };

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className={style.cart_overlay} onClick={onClose}>
      <div className={style.cart_panel} onClick={(e) => e.stopPropagation()}>
        <div className={style.cart_header}>
          <h2>
            Cart ({totalItems} {totalItems === 1 ? "item" : "items"})
          </h2>
          <button className={style.close_btn} onClick={onClose}>
            <MdOutlineCancel />
          </button>
        </div>

        <hr className={style.cart_line} />

        {cartItems.length === 0 ? (
          <div className={style.cart_empty}>
            <p>Your cart is empty.</p>
          </div>
        ) : (
          <>
            <div className={style.cart_items}>
              {cartItems.map((item, index) => (
                <div key={index} className={style.cart_item}>
                  <img
                    src={item.image}
                    alt={item.name}
                    className={style.item_image}
                  />

                  <div className={style.item_info}>
                    <div className={style.item_top_row}>
                      <p className={style.item_name}>{item.name}</p>
                      <button
                        className={style.remove_btn}
                        onClick={() => removeItem(index)}
                      >
                        <RiDeleteBin6Line />
                      </button>
                    </div>

                    <p className={style.item_unit_price}>
                      ${item.price.toFixed(2)}
                    </p>

                    {item.color && (
                      <p className={style.item_color}>Color: {item.color}</p>
                    )}

                    <div className={style.item_bottom_row}>
                      <div className={style.qty_control}>
                        <button onClick={() => decreaseQty(index)}>
                          <FaMinus />
                        </button>
                        <span>{item.quantity}</span>
                        <button onClick={() => increaseQty(index)}>
                          <FaPlus />
                        </button>
                      </div>
                      <p className={style.item_subtotal}>
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <hr className={style.cart_line} />

            <div className={style.promo_section}>
              <MdLocalOffer className={style.promo_icon} />
              <input
                type="text"
                placeholder="Enter a promo code"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                className={style.promo_input}
              />
            </div>

            <hr className={style.cart_line} />

            <div className={style.cart_footer}>
              <div className={style.cart_total}>
                <span>Estimated total</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <p className={style.tax_note}>
                Taxes and shipping are calculated at checkout.
              </p>

              <button className={style.checkout_btn}>Checkout</button>
              <button className={style.view_cart_btn}>View Cart</button>

              <div className={style.secure_badge}>
                <MdLock className={style.lock_icon} />
                <span>Secure Checkout</span>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Cartfirst;
