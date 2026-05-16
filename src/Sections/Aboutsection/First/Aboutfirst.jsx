import React from "react";
import style from "../../Aboutsection/First/Aboutfirst.module.css";
import aboutbg from "../../../assets/About-bg.png";

const Aboutfirst = () => {
  return (
    <div className={style.About_section}>
      <img className={style.aboutbg} src={aboutbg} alt="aboutbg" />
      <div className={style.overlay}></div>

      <div className={style.about_content}>
        <p className={style.title}>
          Our Story: Crafting Timeless Elegance at M. Benish
        </p>
        <p className={style.subtitle}>Masterpieces for Every Moment</p>
      </div>
    </div>
  );
};

export default Aboutfirst;
