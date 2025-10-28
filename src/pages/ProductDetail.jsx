import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import apiClient from "../axios/apiClient";
import Spinner from "react-bootstrap/Spinner";
import ProductList from "../components/ProductList/ProductList";
import { MdKeyboardArrowLeft, MdKeyboardArrowRight } from "react-icons/md";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../store/cart/cartSlice";
import "./ProductDetail.css";

function ProductDetail() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [productInfo, setProductInfo] = useState(null);
  const [selectedImage, setSelectedImage] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [activeTab, setActiveTab] = useState("delivery");

  const cartItems = useSelector((state) => state.cart.items);

  const cartQuantity = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const cartTotal = cartItems.reduce((acc, item) => {
    const price = typeof item.price === "string" ? parseInt(item.price) : item.price;
    const discountPercent = parseFloat(item.sale?.replace("-", "").replace("%", "")) || 0;
    const discountedPrice = price - (price * discountPercent) / 100;
    return acc + discountedPrice * item.quantity;
  }, 0);

  async function fetchProductById() {
    try {
      const response = await apiClient.get(`flowers/${id}`);
      setProductInfo(response.data);
      setSelectedImage(response.data.image);
    } catch (error) {
      console.error("Error fetching product:", error);
    }
  }

  async function fetchRelatedProducts() {
    try {
      const response = await apiClient.get("/flowers");
      const shuffledProducts = response.data.sort(() => Math.random() - 0.5);
      setRelatedProducts(shuffledProducts.slice(0, 8));
    } catch (error) {
      console.error("Error fetching related products:", error);
    }
  }

  useEffect(() => {
    fetchProductById();
    fetchRelatedProducts();
  }, [id]);

  const handleAddToCart = () => {
    dispatch(addToCart({ ...productInfo, quantity }));
    alert(`${productInfo.name} добавлен в корзину (${quantity} шт.)`);
  };

  const handleQuickOrder = () => {
    navigate("/deliver");
  };

  if (!productInfo) {
    return (
      <div className="productDetail__loading">
        <Spinner animation="border" role="status" />
      </div>
    );
  }

  const discountPercent = parseFloat(productInfo.sale?.replace("-", "").replace("%", "")) || 0;
  const discountedPrice = productInfo.price - (productInfo.price * discountPercent) / 100;

  const productImages = [productInfo.image, productInfo.image1, productInfo.image2].filter(Boolean);

  return (
    <div className="productDetail">
      <div className="productDetail__container">
        <div className="productDetail__cartIndicator">
          <Link to="/cart" className="productDetail__cartLink">
            <span className="productDetail__cartIcon">🛒</span>
            <span className="productDetail__cartText">
              {cartQuantity} товар(ов), Итого: {cartTotal.toFixed(2)} сом
            </span>
          </Link>
        </div>

        <div className="productDetail__main">
          <div className="productDetail__gallery">
            <div className="productDetail__mainImage">
              <img 
                src={selectedImage} 
                alt={productInfo.name}
                className="productDetail__image"
              />
            </div>
            <div className="productDetail__thumbnailList">
              {productImages.map((img, index) => (
                <div 
                  key={index} 
                  className={`productDetail__thumbnailItem ${selectedImage === img ? "productDetail__thumbnailItem--active" : ""}`}
                >
                  <img
                    src={img}
                    alt={`${productInfo.name} вид ${index + 1}`}
                    className="productDetail__thumbnail"
                    onClick={() => setSelectedImage(img)}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="productDetail__info">
            <div className="productDetail__header">
              <h1 className="productDetail__title">{productInfo.name}</h1>
              <div className="productDetail__pricing">
                {discountPercent > 0 && (
                  <p className="productDetail__discountedPrice">
                    {discountedPrice.toFixed(2)} сом
                  </p>
                )}
                <p className="productDetail__originalPrice">{productInfo.price} сом</p>
              </div>
              <div className="productDetail__composition">
                <span className="productDetail__compositionLabel">Состав:</span>
                <span className="productDetail__compositionText">{productInfo.size}</span>
              </div>
            </div>

            <div className="productDetail__actions">
              <div className="productDetail__tabs">
                <button
                  onClick={() => setActiveTab("delivery")}
                  className={`productDetail__tab ${activeTab === "delivery" ? "productDetail__tab--active" : ""}`}
                >
                  Получить
                </button>
                <button
                  onClick={() => setActiveTab("description")}
                  className={`productDetail__tab ${activeTab === "description" ? "productDetail__tab--active" : ""}`}
                >
                  Описание
                </button>
              </div>

              <div className="productDetail__tabContent">
                {activeTab === "delivery" ? (
                  <div className="productDetail__orderSection">
                    <div className="productDetail__quantityControl">
                      <div className="productDetail__quantitySelector">
                        <button
                          className="productDetail__quantityButton"
                          onClick={() => setQuantity((prev) => (prev > 1 ? prev - 1 : 1))}
                          aria-label="Уменьшить количество"
                        >
                          <MdKeyboardArrowLeft className="productDetail__quantityIcon" />
                        </button>
                        <span className="productDetail__quantityValue">{quantity}</span>
                        <button
                          className="productDetail__quantityButton"
                          onClick={() => setQuantity((prev) => prev + 1)}
                          aria-label="Увеличить количество"
                        >
                          <MdKeyboardArrowRight className="productDetail__quantityIcon" />
                        </button>
                      </div>
                      <button 
                        className="productDetail__addToCart"
                        onClick={handleAddToCart}
                      >
                        В корзину
                      </button>
                    </div>

                    <button 
                      className="productDetail__quickOrder"
                      onClick={handleQuickOrder}
                    >
                      Быстрый заказ
                    </button>
                  </div>
                ) : (
                  <div className="productDetail__description">
                    <p>{productInfo.description}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="productDetail__related">
        <ProductList data={relatedProducts} />
      </div>
    </div>
  );
}

export default ProductDetail;
