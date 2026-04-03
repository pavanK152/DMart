import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useParams } from "react-router-dom";
import { setCartProducts } from "../ProductSlice";

const PdpComponent = ({ id }) => {
  const [productData, setProductData] = useState(null);
  const screenProducts = useSelector((state) => state.product.screenProducts);

  const [selectedImage, setSelectedImage] = useState(productData?.thumbnail);
  const dispatch = useDispatch();

  function addProductToCart(id) {
    dispatch(setCartProducts(id));
  }

  async function getData() {
    let apiData = await fetch(`https://dummyjson.com/products/${id}`);
    let jsonData = await apiData.json();
    setProductData(jsonData);
  }

  useEffect(() => {
    let product = screenProducts.find((p) => p.id == id);
    if (product) {
      setProductData(product);
    } else {
      getData();
    }
  }, [id]);

  if (!productData) return <div className="p-6">Loading...</div>;

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="grid md:grid-cols-2 gap-10">
        <div>
          <img
            src={selectedImage || productData.thumbnail}
            alt={productData.title}
            className="w-full h-[400px] object-cover rounded-xl"
          />

          <div className="flex gap-3 mt-4">
            {productData.images?.map((img, index) => (
              <img
                key={index}
                src={img}
                onClick={() => setSelectedImage(img)}
                className="w-16 h-16 object-cover rounded-lg cursor-pointer border hover:border-green-500"
              />
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-between">
          <div>
            <h1 className="text-2xl font-bold">{productData.title}</h1>

            <p className="text-gray-500 mt-1">
              {productData.brand} • {productData.category}
            </p>

            <p className="mt-2 text-yellow-500">⭐ {productData.rating} / 5</p>

            <div className="mt-4 flex items-center gap-4">
              <span className="text-3xl font-bold text-green-600">
                ₹{productData.price}
              </span>

              <span className="text-red-500">
                {productData.discountPercentage}% OFF
              </span>
            </div>

            <p className="mt-2 text-sm text-gray-600">
              {productData.stock > 0
                ? `In Stock (${productData.stock})`
                : "Out of Stock"}
            </p>

            <p className="mt-4 text-gray-700">{productData.description}</p>
          </div>

          <div className="mt-6 border rounded-xl p-5 bg-gray-50 shadow-sm">
            <h3 className="text-lg font-semibold mb-3 text-gray-800">
              Product Highlights
            </h3>

            <ul className="list-disc list-inside text-gray-700 space-y-2 text-sm">
              <li>Category: {productData.category}</li>
              <li>Stock available: {productData.stock}</li>
              <li>Brand: {productData.brand}</li>
              <li>Rating: ⭐ {productData.rating}</li>
              <li>Discount: {productData.discountPercentage}% OFF</li>
            </ul>
          </div>

          <div className="mt-6 flex gap-4">
            <button
              onClick={(event) => {
                event.stopPropagation();
                addProductToCart(id);
              }}
              className="bg-green-600 text-white px-6 py-3 rounded-lg"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>

      <div className="mt-10">
        <h2 className="text-xl font-semibold mb-4">Reviews</h2>

        {productData.reviews?.map((review, index) => (
          <div key={index} className="border-b py-3">
            <p className="font-medium">{review.reviewerName}</p>
            <p className="text-yellow-500">⭐ {review.rating}</p>
            <p className="text-gray-600">{review.comment}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PdpComponent;
