import React, { useState } from "react";
import { RiStarSFill } from "react-icons/ri";
import "./Product.css";
import { Link, useNavigate } from "react-router-dom";
import { IoMdHeartEmpty, IoMdHeart } from "react-icons/io";
import { useDispatch, useSelector } from "react-redux";
import {
  addToWishlist,
  removeFromWishlist,
} from "../../store/wishList/WishListSlice";
import { useTranslation } from "react-i18next";



function ProductCard({ card }) {
  const {t } = useTranslation()  
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const wishlist = useSelector((state) => state.wishlist.items);
  const isFavorite = wishlist.some((item) => item.id === card.id);

  function calcDiscountPrice(price, discount) {
    if (!discount || discount === "0%") return price;
    const discountValue = parseFloat(discount.replace(/[%-]/g, ""));
    if (isNaN(discountValue)) return price;
    const newPrice = price - (price * discountValue) / 100;
    return Math.round(newPrice);
  }

  const price =
    typeof card.price === "string" ? parseInt(card.price) : card.price;
  const discountedPrice = calcDiscountPrice(price, card.sale);
  const hasDiscount = card.sale && card.sale !== "0%" && card.sale !== "0";

  const handleFavoriteClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (isFavorite) {
      dispatch(removeFromWishlist(card.id));
    } else {
      dispatch(addToWishlist(card));
    }
  };

  const handleOrderClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    console.log(`Заказан товар: ${card.name}`);
  };

  const handleCardClick = (e) => {
    if (e.target.closest(".heart-btn") || e.target.closest(".order-btn")) {
      e.preventDefault();
    }
  };

  return (
    <Link
      className="card"
      to={`/product/${card.id}`}
      onClick={handleCardClick}
      aria-label={`Товар: ${card.name}, цена: ${
        hasDiscount ? discountedPrice : price
      } сом`}
    >
      {hasDiscount && (
        <div className="sale-badge" aria-label={`Скидка: ${card.sale}`}>
          {card.sale}
        </div>
      )}

      <button
        className={`heart-btn ${isFavorite ? "favorite" : ""}`}
        onClick={handleFavoriteClick}
        aria-label={
          isFavorite ? "Удалить из избранного" : "Добавить в избранное"
        }
      >
        {isFavorite ? <IoMdHeart color="#ff4444" /> : <IoMdHeartEmpty />}
      </button>

      <img
        src={card.image}
        alt={card.name}
        className="card-img"
        loading="lazy"
      />

      <div className="cardInfo">
        <div className="rating" aria-label="Рейтинг: 5 звезд">
       
          <RiStarSFill /><RiStarSFill /><RiStarSFill /><RiStarSFill /><RiStarSFill />
        </div>
        <div className="infoo">
          <h3 className="title">{card.name}</h3>
          <div className="price">
            {hasDiscount ? (
              <>
                <div className="old-price" aria-hidden="true">
                  {price} {t("som")}
                </div>
                <div className="new-price">{discountedPrice} сом</div>
              </>
            ) : (
              <div className="new-price">{price} {t("som")}</div>
            )}
          </div>
        </div>
      </div>

      <button
        className="order-btn"
        onClick={handleOrderClick}
        aria-label={`Заказать ${card.name}`}
      >
        {t("order")}
      </button>
    </Link>
  );
}

export default ProductCard;
