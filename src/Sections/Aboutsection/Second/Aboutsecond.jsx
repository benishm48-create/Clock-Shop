import React from "react";
import style from "../../Aboutsection/Second/Aboutsecond.module.css";
import gearImg from "../../../assets/About_section_bg.png";
import Properties from "../../../Properties";
import { useNavigate } from "react-router-dom";

const Aboutsecond = () => {

  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/shop")
  }

  return (
    <div className={style.about_section}>
      <h1 className={style.heading}>About</h1>

      <div className={style.container}>

        <div className={style.image_div}>
          <img src={gearImg} alt="gear" />
        </div>


        <div className={style.content}>
          <h2 className={style.subheading}>Our Expertise Shines</h2>

          <p>
            Welcome to M. Benish, where time is more than just a measurement –
            it’s a reflection of artistry, heritage, and timeless design. At M.
            Benish, we specialize in curating a stunning collection of clocks
            that seamlessly blend vintage charm with contemporary elegance. Each
            timepiece in our collection is handpicked with care, bringing
            together the finest in craftsmanship, unique design, and a rich
            sense of history.
          </p>

          <p>
            Our journey began with a passion for preserving the beauty of
            timekeeping traditions, while also embracing the modern desire for
            stylish and functional decor. We believe that a clock is more than
            just a tool for keeping track of time – it’s a statement piece that
            enhances the ambiance of any room, whether it’s in your home or
            office. With a deep appreciation for both classic and contemporary
            aesthetics, we have carefully curated a diverse selection of clocks
            that cater to a variety of tastes and preferences.
          </p>

          <p>
            At M. Benish, our dedication to expert craftsmanship is at the heart
            of everything we do. We work with skilled artisans and reputable
            manufacturers who share our commitment to producing timepieces that
            are as durable as they are beautiful. Each clock we offer is crafted
            with precision and attention to detail, ensuring that it not only
            stands the test of time but also becomes an enduring part of your
            space.
          </p>

          <p>
            We invite you to explore our world of timepieces, where each clock
            tells a story and adds a touch of sophistication to your life.
            Whether you’re decorating a cozy living room, a sleek office, or a
            timeless study, M. Benish has the perfect clock to elevate your
            space. Thank you for choosing us as your destination for quality,
            beauty, and timeless elegance.
          </p>

          <Properties onClick={handleClick} text={'Click Me'} padd={'14px 45px'} font={'16px'} bg={'transparent'} col={'black'} br={'50px'} mt={'15px'} transition={'0.3s'} cursor={'pointer'} />


        </div>
      </div>
    </div>
  );
};

export default Aboutsecond;
