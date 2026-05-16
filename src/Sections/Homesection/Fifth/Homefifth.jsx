import React from "react";
import style from "../Fifth/Homefifth.module.css";
import Properties from "../../../Properties";
import { useNavigate } from "react-router-dom";

const Homefifth = () => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/about");
  };

  return (
    <div className={style.whyus_section}>
      <div className={style.whyus_div}>
        <div>
          <p className={style.whyus_heading}>Why Us</p>
        </div>

        <div>
          <p className={style.whyus_para}>Our Commitment</p>
        </div>

        <div>
          <p className={style.whyus_content}>
            We stand out for our dedication to offering exceptional timepieces
            that go beyond telling time. Our clocks are a blend of artistry and
            functionality, adding a touch of sophistication to any setting.
          </p>
        </div>
      </div>
      <div className={style.designs}>
        <p className={style.designs1}>Quality Craftsmanship</p>

        <p className={style.designs2}>Unique Designs</p>

        <p className={style.designs3}>Personalized Service</p>

        <div className={style.btn_div}>
          <Properties
            onClick={handleClick}
            text={"Discover Me"}
            padd={"14px 45px"}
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
    </div>
  );
};

export default Homefifth;
