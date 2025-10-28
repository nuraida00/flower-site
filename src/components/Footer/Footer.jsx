import React from "react";
import "./Footer.css";
import Logo from "../../assets/blooma.png";
import OptimaLogo from "../../assets/optima-removebg-preview.png";
import MbankLogo from "../../assets/mbank_logo_full.png";
import ObankLogo from "../../assets/ObankIcon-removebg-preview.png";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <img src={Logo} alt="BLOOMA" className="footer-logo" />
        </div>

        <div className="footer-nav">
          <div className="footer-nav-column">
            <h3 className="footer-title">ИНФОРМАЦИЯ</h3>
            <ul className="footer-list">
              <li className="footer-item">О НАС</li>
              <li className="footer-item">ДОСТАВКА И ОПЛАТА</li>
              <li className="footer-item">ПОЛИТИКА КОНФИДЕНЦИАЛЬНОСТИ</li>
            </ul>
          </div>

          <div className="footer-nav-column">
            <h3 className="footer-title">СЛУЖБА ПОДДЕРЖКИ</h3>
            <ul className="footer-list">
              <li className="footer-item">КАРТА САЙТА</li>
              <li className="footer-item">ВОЗВРАТ ТОВАРА</li>
              <li className="footer-item">СВЯЗАТЬСЯ С НАМИ</li>
            </ul>
          </div>

          <div className="footer-nav-column">
            <h3 className="footer-title">ЛИЧНЫЙ КАБИНЕТ</h3>
            <ul className="footer-list">
              <li className="footer-item">ЛИЧНЫЙ КАБИНЕТ</li>
              <li className="footer-item">ЗАКЛАДКИ</li>
              <li className="footer-item">ИСТОРИЯ ЗАКАЗА</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="footer-divider"></div>

      <div className="footer-bottom">
        <p className="footer-copyright">Copyright © 2021. Все права защищены</p>

        <div className="footer-payment">
          <span className="payment-text">Способы оплаты:</span>
          <div className="payment-methods">
            <a href="https://www.mbank.kg/">
              <img src={MbankLogo} alt="Mbank" className="payment-logo" />
            </a>
            <a href="https://obank.kg/ru">
              <img src={ObankLogo} alt="Obank" className="payment-logo" />
            </a>
            <a href="https://optimabank.kg/index.php?lang=ru"></a>{" "}
            <img src={OptimaLogo} alt="Optima Bank" className="payment-logo" />
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
