import style from "../Loginsection/Loginpage.module.css";
import { MdOutlineCancel } from "react-icons/md";
import { useNavigate } from "react-router-dom";

const Loginpage = () => {

  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/")
  }

  return (
    <div className={style.overlay}>
      <div className={style.modal}>
        <span className={style.close} onClick={handleClick}>
          <MdOutlineCancel />
        </span>

        <p className={style.title}>Demo Mode</p>

        <p className={style.subtitle}>
          To make this template yours, start editing it.
        </p>

        <button className={style.btn} onClick={handleClick}>
          OK
        </button>
      </div>
    </div>
  );
};

export default Loginpage;
