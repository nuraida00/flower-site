

import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  removeFromCart,
  clearCart,
  addToCart,
  decreaseQuantity,
} from "../store/cart/cartSlice";
import { IoClose } from "react-icons/io5";
import { FaShoppingCart } from "react-icons/fa";
import "./Cart.css";

function Cart() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const handleIncreaseQuantity = (item) => {
    dispatch(addToCart(item));
  };

  const handleDecreaseQuantity = (itemId) => {
    dispatch(decreaseQuantity(itemId));
  };

  const handleRemoveItem = (itemId) => {
    dispatch(removeFromCart(itemId));
  };

  const handleClearCart = () => {
    if (window.confirm("Вы уверены, что хотите очистить корзину?")) {
      dispatch(clearCart());
    }
  };

  const handleContinueShopping = () => {
    window.history.back();
  };

  const navigate = useNavigate();
  function handleClick() {
    navigate("/deliver"); 
  }
  const calcDiscountPrice = (price, discount) => {
    if (!discount || discount === "0%") return price;
    const discountValue = parseFloat(discount.replace(/[%-]/g, ""));
    if (isNaN(discountValue)) return price;
    const newPrice = price - (price * discountValue) / 100;
    return Math.round(newPrice);
  };

  const totalPrice = cartItems.reduce((acc, item) => {
    const price =
      typeof item.price === "string" ? parseInt(item.price) : item.price;
    const discountedPrice = calcDiscountPrice(price, item.sale);
    return acc + discountedPrice * item.quantity;
  }, 0);

  if (cartItems.length === 0) {
    return (
      <div className="cart-container">
        <div className="cart-header">
          <h1>Корзина покупок</h1>
        </div>
        <div className="cart-empty">
          <div>
            <FaShoppingCart className="empty-icon" />
          </div>
          <h2>Ваша корзина пуста</h2>
          <p>Добавляйте товары в корзину, чтобы сделать заказ</p>
          <button
            className="continue-shopping-btn"
            onClick={handleContinueShopping}
          >
            Продолжить покупки
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <div className="cart-header">
        <h1>Корзина покупок</h1>
        <div className="cart-info">
          <span>
            {cartItems.length} {getItemsCountText(cartItems.length)}
          </span>
          <button className="clear-cart-btn" onClick={handleClearCart}>
            Очистить корзину
          </button>
        </div>
      </div>

      <div className="wishlist-items">
        {cartItems.map((item) => {
          const price =
            typeof item.price === "string" ? parseInt(item.price) : item.price;
          const discountedPrice = calcDiscountPrice(price, item.sale);
          const hasDiscount =
            item.sale && item.sale !== "0%" && item.sale !== "0";
          const itemTotal = discountedPrice * item.quantity;

          return (
            <div key={item.id} className="cart-item">
              <div className="item-image">
                <img src={item.image} alt={item.name} loading="lazy" />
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
                      <span className="old-price">
                        {price.toLocaleString()} сом
                      </span>
                      <span className="current-price">
                        {discountedPrice.toLocaleString()} сом
                      </span>
                    </>
                  ) : (
                    <span className="current-price">
                      {price.toLocaleString()} сом
                    </span>
                  )}
                </div>

                <div className="quantity-controls">
                  <button
                    className="quantity-btn"
                    onClick={() => handleDecreaseQuantity(item.id)}
                    disabled={item.quantity <= 1}
                  >
                    -
                  </button>
                  <span className="quantity-display">{item.quantity}</span>
                  <button
                    className="quantity-btn"
                    onClick={() => handleIncreaseQuantity(item)}
                  >
                    +
                  </button>
                </div>

                <div className="item-total">
                  Итого: <strong>{itemTotal.toLocaleString()} сом</strong>
                </div>
              </div>

              <div className="item-actions">
                <button
                  className="remove-btn"
                  onClick={() => handleRemoveItem(item.id)}
                  title="Удалить из корзины"
                  aria-label="Удалить из корзины"
                >
                  <IoClose className="close-icon" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="cart-footer">
        <div className="cart-summary">
          <div className="total-price">
            <span>Общая сумма:</span>
            <strong>{totalPrice.toLocaleString()} сом</strong>
          </div>
          <p className="delivery-info">Бесплатная доставка от 5000 сом</p>
        </div>

        <div className="cart-actions">
          <button
            className="continue-shopping-btn secondary"
            onClick={handleContinueShopping}
          >
            Продолжить покупки
          </button>
          <button className="checkout-btn" onClick={handleClick}>
            Оформить заказ
          </button>
        </div>
      </div>
    </div>
  );
}

// Вспомогательная функция для правильного склонения
function getItemsCountText(count) {
  const lastDigit = count % 10;
  const lastTwoDigits = count % 100;

  if (lastTwoDigits >= 11 && lastTwoDigits <= 19) {
    return "товаров";
  }

  if (lastDigit === 1) {
    return "товар";
  }

  if (lastDigit >= 2 && lastDigit <= 4) {
    return "товара";
  }

  return "товаров";
}

export default Cart;
