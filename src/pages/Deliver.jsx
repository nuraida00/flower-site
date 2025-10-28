import React, { useState } from "react";
import "./Deliver.css";
import { useSelector, useDispatch } from "react-redux";
import { clearCart } from "../store/cart/cartSlice";

function Deliver() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const dispatch = useDispatch();

  const cartItems = useSelector((state) => state.cart.items);

  const handleClearCart = () => {
    dispatch(clearCart());
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Отправленные данные:", formData);
    alert("Успешно закажен!");
    setFormData({ name: "", email: "", message: "" });
    handleClearCart();
  };

  console.log(cartItems);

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

  return (
    <div className="deliver-container">
      <h1>Оформление заказа</h1>

      <div className="content-wrapper">
        <div className="left-bar-deliver">
          {/* Здесь может быть дополнительная информация о заказе */}
          {cartItems.map((item) => (
            <div key={item.id}>
              <img src={item.image} alt="" />
            </div>
          ))}
        </div>

        <div className="feedback-form-container">
          <h2 className="form-title">Заполните форму для оформление заказа</h2>

          <form className="feedback-form" onSubmit={handleSubmit}>
            <strong>{totalPrice.toLocaleString()}сом</strong>
            {/* <select name="" id="">
              <option value="">метод оплаты</option>
              <option value="">MBank</option>
              <option value="">Optima</option>
              <option value="">OBank</option>
            </select> */}
            <div class="feedback-form">
  <select name="payment" id="payment-method">
    <option value="">Метод оплаты</option>
    <option value="mbank">MBank</option>
    <option value="optima">Optima</option>
    <option value="obank">OBank</option>
  </select>
</div>

            <div className="form-group">
              <label htmlFor="name" className="form-label">
                Ваше имя
              </label>
              <input
                type="text"
                id="name"
                name="name"
                className="form-input"
                value={formData.name}
                onChange={handleChange}
                placeholder="name"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email" className="form-label">
                E-Mail адрес
              </label>
              <input
                type="email"
                id="email"
                name="email"
                className="form-input"
                value={formData.email}
                onChange={handleChange}
                placeholder="example@mail.com"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="message" className="form-label">
                Куда
              </label>
              <textarea
                id="message"
                name="message"
                className="form-textarea"
                value={formData.message}
                onChange={handleChange}
                placeholder="your addres"
                rows="5"
                required
              />
            </div>

            <button type="submit" className="submit-button">
              Заказать
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Deliver;
