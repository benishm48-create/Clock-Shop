import React, { useState } from "react";
import style from "../Sixth/Homesixth.module.css";
import img from "../../../assets/form-1.png";
import axios from "axios";
import { CgDanger } from "react-icons/cg";
import Properties from "../../../Properties";

const Homesixth = () => {
  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
  const [email, setEmail] = useState("");
  const [message, setmessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState({});

  const validate = () => {
    const newError = {};

    if (!firstname) {
      newError.firstname = "Enter a first name.";
    }

    if (!lastname) {
      newError.lastname = "Enter a last name.";
    }

    if (!email) {
      newError.email = "This Field is Required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newError.email = "Enter an email address like example@mysite.com.";
    }

    if (!message) {
      newError.message = "This Field is Required";
    }

    setError(newError);

    return Object.keys(newError).length === 0;
  };

  const handleSubmit = async () => {
    if (validate()) {
      console.log("Form Submitted Successfully");

      try {
        const pay = {
          Firstname: firstname,
          Lastname: lastname,
          email: email,
          Message: message,
        };

        await axios.post(`https://jsonplaceholder.typicode.com/users`, pay);
      } catch (err) {
        console.log(err);
      }
    }
  };

  const handleReset = () => {
    setFirstname("");
    setLastname("");
    setEmail("");
    setmessage("");
    setError({});
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="container">
        <h2>Form Submitted Successfully!</h2>

        <button className="btn" onClick={handleReset}>
          Submit Another
        </button>
      </div>
    );
  }

  return (
    <div className={style.contact_section}>
      <p className={style.contact_heading}>Contact Us</p>

      <div className={style.div_line}></div>

      <div className={style.form_flex}>
        <div>
          <img className={style.img_box} src={img} alt="clock shop" />
        </div>

        <div className={style.form_container}>
          <div>
            <p className={style.form_p}>Get in touch with us today</p>
          </div>

          <div>
            <label>First Name *</label>

            <input
              type="text"
              className={style.input_box}
              value={firstname}
              onChange={(e) => setFirstname(e.target.value)}
            />

            {error.firstname ? (
              <p>
                <CgDanger /> {error.firstname}
              </p>
            ) : (
              ""
            )}
          </div>

          <div>
            <label>Last Name </label>

            <input
              type="text"
              className={style.input_box}
              value={lastname}
              onChange={(e) => setLastname(e.target.value)}
            />

            {error.lastname ? (
              <p>
                <CgDanger /> {error.lastname}
              </p>
            ) : (
              ""
            )}
          </div>

          <div>
            <label>email</label>

            <input
              type="text"
              className={style.input_box}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            {error.email ? (
              <p>
                <CgDanger /> {error.email}
              </p>
            ) : (
              ""
            )}
          </div>

          <div>
            <label>Write a message</label>

            <input
              type="text"
              className={style.input_box}
              value={message}
              onChange={(e) => setmessage(e.target.value)}
            />

            {error.message ? <p>{error.message}</p> : ""}
          </div>

          <div>
            <div className={style.form_btn}>
              <div>
                <div className={style.class} onClick={handleSubmit}>
                  <Properties
                    text={"Submit"}
                    padd={"10px 25px"}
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
        </div>
      </div>
    </div>
  );
};

export default Homesixth;
