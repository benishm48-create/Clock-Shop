import React from "react";
import style from "../Fourth/Homefourth.module.css";
import Discover from "../../../assets/Discover-img.png";
import Properties from "../../../Properties";
import { useNavigate } from "react-router-dom";

const Homefourth = () => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/shop");
  };

  return (
    <div>
      <section className={style.discover_section}>
        <div className={style.discover_container}>
          <div className={style.discover_content}>
            <h1>Discover</h1>
            <h3>Timeless Treasures</h3>
            <p>
              Unlock the essence of time with our exquisite clock collection.
              Each piece is a work of art, meticulously designed to enhance your
              space and captivate your senses.
            </p>

            <div className={style.class}>
              <Properties
                onClick={handleClick}
                text={"Shop Now"}
                padd={"10px 25px"}
                font={"16px"}
                bg={"black"}
                col={"white"}
                br={"50px"}
                mt={"15px"}
                transition={"0.3s"}
                cursor={"pointer"}
              />
            </div>
          </div>

          <div className={style.discover_image}>
            <img src={Discover} alt="Clock" />
          </div>
        </div>
      </section>
    </div>
  );
};
export default Homefourth;
