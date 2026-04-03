import React from "react";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { setCartProducts } from "../ProductSlice";

const ProductCard = ({ productData }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  if (!productData || !productData.id) return null;
  const {
    id,
    title,
    description,
    category,
    price,
    discountPercentage,
    brand,
    thumbnail,
  } = productData || {};
  function addProductToCart(id) {
    dispatch(setCartProducts(id));
  }

  function handlePdpNavigation() {
    navigate(`/products/${id}`);
  }
  return (
    <div
      onClick={handlePdpNavigation}
      className="bg-white rounded-xl shadow-md hover:shadow-lg transition duration-300 p-3 flex flex-col justify-between"
    >
      <div className="w-full h-40 overflow-hidden rounded-lg">
        <img
          src={thumbnail}
          alt={title}
          className="w-full h-full object-cover hover:scale-105 transition duration-300"
        />
      </div>

      <div className="mt-3 flex flex-col flex-grow">
        <h3 className="text-sm font-semibold text-gray-800 line-clamp-2">
          {title}
        </h3>

        <p className="text-xs text-gray-500 mt-1">
          {brand} • {category}
        </p>

        <p className="text-xs text-gray-400 mt-1 line-clamp-2">{description}</p>

        <div className="flex items-center justify-between mt-3">
          <span className="text-lg font-bold text-green-600">₹{price}</span>

          <span className="text-xs text-red-500 font-medium">
            {discountPercentage}% OFF
          </span>
        </div>

        <button
          onClick={(event) => {
            event.stopPropagation();
            addProductToCart(id);
          }}
          className="mt-3 bg-green-600 hover:bg-green-700 text-white text-sm font-medium py-2 rounded-lg transition duration-300"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
