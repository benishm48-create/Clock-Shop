import React, { useState } from "react";
import style from "../Footersection/Footer.module.css";
import { FaFacebook, FaYoutube } from "react-icons/fa";
import { CgDanger } from "react-icons/cg";
import axios from "axios";
import Properties from "../../Properties";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState({});

  const validate = () => {
    const newError = {};

    if (!email) {
      newError.email = "This Field is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newError.email = "Enter a valid email (example@mysite.com)";
    }

    setError(newError);
    return Object.keys(newError).length === 0;
  };

  const handleSubmit = async () => {
    if (validate()) {
      try {
        const res = await axios.post(
          `https://jsonplaceholder.typicode.com/users`,
          { email }
        );

        console.log(res.data);
      } catch (err) {
        console.log(err);
      }
    }
  };

  return (
    <div className={style.footer}>
      <div className={style.footer_container}>
        <div className={style.footer_left}>
          <p>M. Benish</p>

          <p className={style.footer_p}>Stay in Touch!</p>

          <label>Email *</label>

          <input
            type="email"
            className={style.input_box}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          {error.email && (
            <p className={style.email}>
              <CgDanger /> {error.email}
            </p>
          )}

          <div className={style.checkbox}>
            <input type="checkbox" id="subscribe" />

            <label htmlFor="subscribe">
              Yes, subscribe me to your newsletter.
            </label>
          </div>

          <div onClick={handleSubmit}>
            <Properties
              text={"Submit"}
              width={"240px"}
              padd={"10px"}
              font={"16px"}
              bg={"black"}
              col={"white"}
              br={"30px"}
              mt={"15px"}
              transition={"0.3s"}
              cursor={"pointer"}
            />
          </div>
        </div>

        <div className={style.flex_div}>
          <div className={style.flex}>
            <div className={style.footer_right}>
              <div className={style.contact}>
                <p>123-456-7890</p>
                <p>info@mysite.com</p>
              </div>

              <div className={style.address}>
                <p>500 Terry Francine St. San Francisco, CA 94158</p>
              </div>
            </div>

            <div className={style.links}>
              <a href="/">Privacy Policy</a>
              <a href="/">Accessibility Statement</a>
              <a href="/">Shipping Policy</a>
              <a href="/">Terms & Conditions</a>
              <a href="/">Refund Policy</a>
            </div>
          </div>

          <div className={style.social}>
            <span>
              <FaFacebook />
            </span>

            <span>
              <FaYoutube />
            </span>
          </div>
        </div>
      </div>

      <div className={style.footer_bottom}>
        © 2025 by M. Benish. Powered and secured by
        <span className={style.wix}>Wix</span>
      </div>
    </div>
  );
};

export default Footer;
