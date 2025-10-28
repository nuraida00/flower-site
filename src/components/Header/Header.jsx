import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiMenu, FiSearch, FiMessageSquare } from "react-icons/fi";
import { IoPersonOutline, IoCartOutline } from "react-icons/io5";
import { FaRegHeart } from "react-icons/fa";
import { TbTruckDelivery } from "react-icons/tb";
import { GoTriangleDown } from "react-icons/go";
import { HiOutlineHome } from "react-icons/hi";
import Burger from "../Burgermenu/Burger";
import Category from "../Category/Category";
import Logo from "../../assets/blooma.png";
import { useTranslation } from "react-i18next";
import "./Header.css";

function Header() {
  const [burgerOpen, setBurgerOpen] = useState(false);
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [text, setText] = useState("");
  const navigate = useNavigate();
  const { t } = useTranslation()

  // Поиск по Enter
  function handleKeyDown(e) {
    if (e.keyCode === 13 && text.trim() !== "") {
      navigate(`/search?name=${text}`);
    }
  }

  // Поиск по клику на кнопку 
  function handleSearchClick() {
    if (text.trim() !== "") {
      navigate(`/search?name=${text}`);
    }
  }

  return (
    <div className="header-wrapper">
      {/* Верхняя часть */}
      <div className="top-header">
        <div className="left-bar">
          <div className="burger-menu">
            <div className="burger-icon">
              <FiMenu onClick={() => setBurgerOpen(true)} />
            </div>
          </div>
          <img src={Logo} alt="BLOOMA" className="logo-img" />
        </div>
        <div className="sign-side">
          <div className="Log-in">
            <IoPersonOutline className="nav-icon" />
            <p className="sign-p">{t("log in")}</p>
          </div>
          <div className="header-devider"></div>
          <p className="sign-p">{t("signup")}</p>
        </div>
      </div>

      {/* Нижняя часть */}
      <div className="bottom-header">
        <div className="bottom-header-box">
          <div className="search-header">
            <div>
              <div className="box-category">
                <button
                  onClick={() => setCategoryOpen(true)}
                  className="category-button"
                >
                  <GoTriangleDown className="down-arrow-category" />                  
                   {t("Search by category")}
                  {/* Поиск по категориям         */}
                </button>
              </div>
            </div>

            {/*  Поле поиска */}
            <div className="search">
              <input
                type="text"
                placeholder={t("search by product")}
                className="search-input"
                value={text}
                onChange={(e) => setText(e.target.value)}
                onKeyDown={handleKeyDown}
              />
              <button className="search-btn" onClick={handleSearchClick}>
                <FiSearch size={18} />
              </button>
            </div>
          </div>

          <div className="right-bar">
            <Link to="/">
              <HiOutlineHome className="icon" />
            </Link>
            <Link to="/wishlist">
              <FaRegHeart className="icon" />
            </Link>
            <Link to="/cart">
              <IoCartOutline className="icon" />
            </Link>
            <Link to="/feedback">
              <FiMessageSquare className="icon" />
            </Link>
            <Link to="/deliver">
              <TbTruckDelivery className="icon" />
            </Link>
          </div>
        </div>
      </div>

      {burgerOpen && <Burger onClose={() => setBurgerOpen(false)} />}
      {categoryOpen && <Category onClose={() => setCategoryOpen(false)} />}
    </div>
  );
}

export default Header;
