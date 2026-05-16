import React from "react";
import style from "../First/Homefirst.module.css";
import Homebg from "../../../../src/assets/Home-bg.png";
import Properties from "../../../Properties";
import { useNavigate } from "react-router-dom";

const Homefirst = () => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/shop");
  };

  return (
    <div className={style.container}>
      <div
        style={{
          backgroundImage: `url(${Homebg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "100vh",
        }}
      >
        <div className={style.overlay}></div>

        <div className={style.herosection}>
          <div className={style.heroContent}>
            <h1>Welcome to M.BENISH Where Time Meets Elegance</h1>
            <p>Your Clock Destination</p>
            <div className={style.button}>
              <Properties
                text={"Shop Now"}
                padd={"18px 55px"}
                font={"16px"}
                bg={"transparent"}
                col={"#fef8e5"}
                br={"50px"}
                mt={"15px"}
                transition={"0.3s"}
                cursor={"pointer"}
                border={"1px solid #fef8e5"}
                onClick={handleClick}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Homefirst;
