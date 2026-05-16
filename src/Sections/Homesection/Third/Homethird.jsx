import React from "react";
import style from "../../Homesection/Third/Homethird.module.css";
import stry from "../../../assets/Our-story-1.png";
import stry1 from "../../../assets/Our-story-2.png";
import Properties from "../../../Properties";
import { useNavigate } from "react-router-dom";

const Homethird = () => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/about");
  };

  return (
    <div className={style.third_div}>
      <div className={style.our_title}>
        <div>
          <p className={style.third_title}>Our Story</p>
        </div>
        <div>
          <img className={style.stry} src={stry} alt="stry" />
        </div>
      </div>
      <div className={style.ourstry_content}>
        <div>
          <img className={style.stry1} src={stry1} alt="stry1" />
        </div>
        <div>
          <div>
            <p className={style.stry_heading}>Crafting Timepieces</p>
          </div>
          <div>
            <p className={style.stry_content}>
              At M. Benish, we take pride in curating a diverse collection of
              unique clocks, blending vintage charm with contemporary elegance.
              Our dedication to expert craftsmanship and personalized service
              ensures that each clock we offer is a testament to quality and
              beauty. Explore our world of timepieces and discover the perfect
              addition to your home or office.
            </p>
          </div>
          <div className={style.class}>
            <Properties
              onClick={handleClick}
              text={"Discover Me"}
              padd={"14px 45px"}
              font={"16px"}
              bg={"transparent"}
              col={"black"}
              br={"50px"}
              mt={"15px"}
              transition={"0.3s"}
              cursor={"pointer"}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Homethird;
