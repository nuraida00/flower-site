import React from "react";
import { Link } from "react-router-dom";
import { FaWhatsapp, FaInstagram } from "react-icons/fa";
import { PiTelegramLogo } from "react-icons/pi";
import { TbBrandFacebook } from "react-icons/tb";
import { FiPhone, FiX } from "react-icons/fi";
import { useTranslation } from "react-i18next";
import "./Burger.css";

function Burger({ onClose }) {
  const {t,i18n } = useTranslation()
    function change(e){
    let lng = e.target.value;
    i18n.changeLanguage(lng)
  }
  return (
    <div className="burger-overlay">
      <div className="burger-box">
        
        <div className="burger-close" onClick={onClose}>
          <FiX size={22} />
        </div>

        <div className="language">
          <select onChange={change}>
            <option value="ru">Русский</option>
            <option value="kg">Кыргызча</option>
            <option value="en">English</option>
          </select>
        </div>

        <div className="currency">
          <select>
            <option>{t("сом")}</option>
            <option>dollar</option>
          </select>
        </div>

        <div className="contact">
          <Link to="/contact" onClick={onClose}>
            <p className="con-p">
              <FiPhone /> {t("contact")}
            </p>
          </Link>
        </div>

        <div className="social-icons">
          <ul>
            <li>
              <FaWhatsapp />
            </li>
            <li>
              <FaInstagram />
            </li>
            <li>
              <PiTelegramLogo />
            </li>
            <li>
              <TbBrandFacebook />
            </li>
          </ul>
        </div>
      </div>
     
      <div className="burger-backdrop" onClick={onClose}></div>
    </div>
  );
}

export default Burger;
