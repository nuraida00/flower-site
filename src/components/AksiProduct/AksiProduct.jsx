import React from "react";
import Product from "../Product/Product";

function AksiProduct({ data }) {
  console.log(data);

  return (
    <div className="product-list">
      <div className="grid-card">
        {data && data.map((item) => <Product key={item.id} card={item} />)}
      </div>
    </div>
  );
}

export default AksiProduct;
