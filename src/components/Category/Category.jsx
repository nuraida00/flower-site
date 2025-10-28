import React from "react";
import "./Category.css";
import { FiX } from "react-icons/fi";
import { Link } from "react-router-dom";

function Category({ onClose }) {
  return (
    <div>
      <div className="category-overlay">
        <div className="category-box">
          <div className="category-close" onClick={onClose}>
            <FiX size={22} />
          </div>

          <div className="category-list">
            <ul>
              <li><Link to="/category/flowers" onClick={onClose}>Цветы</Link></li>
              <li><Link to="/category/cake" onClick={onClose}>Торты</Link></li>
              <li><Link to="/category/toy" onClick={onClose}>Игрушки</Link></li>
              <li><Link to="/category/balloons" onClick={onClose}>Шарики</Link></li>
              <li><Link to="/category/fruits" onClick={onClose}>Фрукты</Link></li>
            </ul>
          </div>
        </div>
        <div className="category-backdrop" onClick={onClose}></div>
      </div>
    </div>
  );
}

export default Category;
