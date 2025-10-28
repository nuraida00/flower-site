// import React, { useEffect, useState } from "react";
// import Banner from "../components/Banner/Banner";
// import apiClient from "../axios/apiClient";
// import ProductList from "../components/ProductList/ProductList";

// function Home() {
//   const [products, setProducts] = useState([]);

//   async function getProduct() {
//     try {
//       const res = await apiClient.get("/flowers");
//       console.log(res.data);
//       const shuffled = res.data.sort(() => Math.random() - 0.5);
//       setProducts(shuffled);
//     } catch (error) {
//       console.error(error);
//     }
//   }

//   useEffect(() => {
//     getProduct();
//   }, []);
  

//   return (
//     <div>
//       <Banner />
//       <ProductList data={products} />
//     </div>
//   );
// }

// export default Home;


import React, { useEffect, useState } from "react";
import Banner from "../components/Banner/Banner";
import apiClient from "../axios/apiClient";
import ProductList from "../components/ProductList/ProductList";
import SaleProduct from "../components/SaleProduct/SaleProduct";
import AksiProduct from "../components/AksiProduct/AksiProduct";

function Home() {
  const [products, setProducts] = useState([]);

  async function getProduct() {
    try {
      const res = await apiClient.get("/flowers");
      console.log(res.data);
      const shuffled = res.data.sort(() => Math.random() - 0.5);
      const limited = shuffled.slice(0, 15); // только 15 карточек
      setProducts(limited);
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    getProduct();
  }, []);

  const descountProduct = products.filter((item)=> item.sale !== "0%")
  console.log(products);
  console.log(descountProduct);
  
  

  return (
    <div>
      <Banner />
        <h1 className="recommended">Рекомендуемые</h1>
      <SaleProduct data={products} />
        <h1 className="recommended">Акции</h1>
      <AksiProduct data={descountProduct} />

    </div>
  );
}

export default Home;

