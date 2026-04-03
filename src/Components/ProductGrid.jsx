import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { setScreenProducts } from "../ProductSlice";
import ProductCard from "./ProductCard";

const ProductGrid = () => {
  const dispatch = useDispatch();
  const screenProducts = useSelector((state) => state.product.screenProducts);
  async function getData() {
    try {
      if (screenProducts && screenProducts.length > 0) return;

      let apiData = await fetch(`https://dummyjson.com/products`);

      let jsonData = await apiData.json();

      dispatch(setScreenProducts(jsonData.products));
    } catch (err) {
      console.log("ERROR:", err);
    }
  }

  useEffect(() => {
    getData();
  }, []);
  return (
    <div className="px-6 py-4">
      {/* Title */}
      <h2 className="text-xl font-semibold mb-4 text-gray-800">
        Featured Products
      </h2>

      {/* Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
        {Array.isArray(screenProducts) && screenProducts.length > 0 ? (
          screenProducts.map((product) => {
            if (!product || !product.id) return null;

            return <ProductCard key={product.id} productData={product} />;
          })
        ) : (
          <p>Loading...</p>
        )}
      </div>
    </div>
  );
};

export default ProductGrid;
