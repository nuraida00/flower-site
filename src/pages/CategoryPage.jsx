import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import apiClient from "../axios/apiClient";
import ProductList from "../components/ProductList/ProductList";

function CategoryPage() {
  const { categoryName } = useParams();
  const [list, setList] = useState([]);

  async function getCategory() {
    try {     
      const res = await apiClient.get(`/flowers?category=${categoryName}`);
      console.log(res.data);
      setList(res.data);
    } catch (error) {
      console.log(error);
    }
  }
  useEffect(() => {
    getCategory();
  }, []);
  return (
    <div>
      <ProductList data={list} />
    </div>
  );
}

export default CategoryPage;
