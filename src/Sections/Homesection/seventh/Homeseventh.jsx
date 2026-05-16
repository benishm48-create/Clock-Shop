import React from "react";
import style from "../seventh/Homeseventh.module.css";
import explore from "../../../assets/Explore-img.png";

const Homeseventh = () => {
  return (
    <div className={style.Explore}>
      <p className={style.Explore_heading}>Explore</p>

      <div className={style.content_section}>
        <div className={style.img_div}>
          <div>
            <img className={style.explore_img} src={explore} alt="explore" />
          </div>
        </div>

        <div className={style.flex}>
          <div className={style.column}>
            <div className={style.box}>
              <p>Craftsmanship</p>
              <p>Quality Matters</p>
              <span></span>
            </div>

            <div className={style.box}>
              <p>Designs</p>
              <p>Unique & Elegant</p>
            </div>
          </div>

          <div className={style.column}>
            <div className={style.box}>
              <p>Service</p>
              <p>Your Satisfaction</p>
              <span></span>
            </div>

            <div className={style.box}>
              <p>Discover</p>
              <p>Time's Beauty</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Homeseventh;
