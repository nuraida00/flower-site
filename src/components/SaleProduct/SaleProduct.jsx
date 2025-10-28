import React from "react";
import Product from "../Product/Product";

function SaleProduct({ data }) {
  console.log(data);

  return (
    <div className="product-list">
      <div className="grid-card">
        {data && data.slice(9, 30).map((item) => <Product key={item.id} card={item} />)}
      </div>
    </div>
  );
}

export default SaleProduct;
