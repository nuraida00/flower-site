import React from "react";
import "./ProductList.css";
import Product from "../Product/Product";

function ProductList({ data }) {
  console.log(data);

  return (
    <div className="product-list">
      <div className="grid-card">
        {data && data.map((item) => <Product key={item.id} card={item} />)}
      </div>
    </div>
  );
}

export default ProductList;
