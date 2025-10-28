import React, { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import apiClient from '../axios/apiClient'
import ProductList from '../components/ProductList/ProductList'

function Search() {
  const [list, setList] = useState([])
  const location = useLocation()

  const params = new URLSearchParams(location.search)
  const name = params.get("name")

  async function getSearch() {
    try {
      const res = await apiClient.get(`flowers?name=${name}`)
      setList(res.data)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    getSearch()
  }, [name]) 

  return (
    <div>
      <ProductList data={list} />
    </div>
  )
}

export default Search
