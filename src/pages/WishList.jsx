import React from "react";
import "./WishList.css";
import { useSelector, useDispatch } from "react-redux";
import { removeFromWishlist } from "../store/wishList/WishListSlice";
import { IoClose } from "react-icons/io5";
import { FaHeart } from "react-icons/fa6";
import { addToCart } from "../store/cart/cartSlice";
import { useTranslation } from "react-i18next";

function WishList() {
const { t } = useTranslation()
  


  const handleAddToCart = (item, quantity = 1) => {
    dispatch(addToCart({ ...item, quantity }));
    alert(`${item.name} добавлен в корзину (${quantity} шт.)`);
  };

  const dispatch = useDispatch();

  // Получаем избранные товары из Redux
  const wishlistItems = useSelector((state) => state.wishlist.items);


  const calcDiscountPrice = (price, discount) => {
    if (!discount || discount === "0%") return price;
    const discountValue = parseFloat(discount.replace(/[%-]/g, ""));
    if (isNaN(discountValue)) return price;
    const newPrice = price - (price * discountValue) / 100;
    return Math.round(newPrice);
  };

  
  const clearWishlist = () => {
    localStorage.removeItem("wishlist");
    window.location.reload(); 
  };

  if (wishlistItems.length === 0) {
    return (
      <div className="wishlist-container">
        <div className="wishlist-header">
          <h1>{t("My wishlist")}</h1>
        </div>
        <div className="wishlist-empty">
          <div>
            <FaHeart className="empty-icon" />
          </div>
          <h2>{t("Your wishlist is empty")}</h2>
          <p>{t("Add products to favorites so you don’t lose them")}</p>
          <button
            className="continue-shopping-btn"
            onClick={() => window.history.back()}
          >
            {t("Continue shopping")}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="wishlist-container">
      <div className="wishlist-header">
        <h1>{t("My wishlist")}</h1>
        <div className="wishlist-info">
          <span>{wishlistItems.length} товар(ов)</span>
          <button className="clear-wishlist-btn" onClick={clearWishlist}>
            Очистить список
          </button>
        </div>
      </div>

      <div className="wishlist-items">
        {wishlistItems.map((item) => {
          const price =
            typeof item.price === "string" ? parseInt(item.price) : item.price;
          const discountedPrice = calcDiscountPrice(price, item.sale);
          const hasDiscount =
            item.sale && item.sale !== "0%" && item.sale !== "0";

          return (
            <div key={item.id} className="wishlist-item">
              <div className="item-image">
                <img src={item.image} alt={item.name} />
                {hasDiscount && (
                  <div className="discount-badge">{item.sale}</div>
                )}
              </div>

              <div className="item-details">
                <h3 className="item-title">{item.name}</h3>
                <div className="item-category">{item.category}</div>

                <div className="item-price">
                  {hasDiscount ? (
                    <>
                      <span className="old-price">{price} {t("som")}</span>
                      <span className="current-price">
                        {discountedPrice} {t("som")}
                      </span>
                    </>
                  ) : (
                    <span className="current-price">{price} {t("som")}</span>
                  )}
                </div>
              </div>

              <div className="item-actions">
                <button
                  className="remove-btn"
                  onClick={() => dispatch(removeFromWishlist(item.id))}
                  title="Удалить из избранного"
                >
                  <IoClose className="close-btn" />
                </button>

                <button
                  className="add-to-cart-btn"
                  onClick={() => handleAddToCart(item)}
                >
                 {t("Add to cart")}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="wishlist-footer">
        <button
          className="continue-shopping-btn"
          onClick={() => window.history.back()}
        >
            {t("Continue shopping")}         
        </button>
      </div>
    </div>
  );
}

export default WishList;
