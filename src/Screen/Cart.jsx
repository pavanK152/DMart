import React from "react";
import Navbar from "../Components/Navbar";
import { useSelector, useDispatch } from "react-redux";
import { removeCartProducts } from "../ProductSlice";

const Cart = () => {
  const dispatch = useDispatch();
  const cartProducts = useSelector((store) => store.product.cartProducts);
  const screenProducts = useSelector((store) => store.product.screenProducts);

  const cartProductsData = Object.keys(cartProducts).map((id) => {
    const productData = screenProducts.find((pdata) => pdata.id === Number(id));

    return {
      id: Number(id),
      quantity: cartProducts[id].quantity,
      productData: productData,
    };
  });

  function removeProductFromcart(id) {
    dispatch(removeCartProducts(id));
  }

  //  Total Price Calculation (safe)
  const totalAmount = cartProductsData.reduce((acc, item) => {
    if (!item.productData) return acc;
    return acc + item.productData.price * item.quantity;
  }, 0);

  return (
    <div>
      <Navbar />

      <div className="max-w-6xl mx-auto p-6 grid md:grid-cols-3 gap-6">
        {/* LEFT - CART ITEMS */}
        <div className="md:col-span-2 space-y-4">
          <h2 className="text-xl font-semibold">Shopping Cart</h2>

          {cartProductsData.map((item, index) => {
            const { productData, quantity } = item;

            if (!productData) return null;

            return (
              <div
                key={item.id}
                className="flex gap-4 border p-4 rounded-lg shadow-sm bg-white"
              >
                <img
                  src={productData.thumbnail}
                  className="w-24 h-24 object-cover rounded"
                />

                <div className="flex flex-col flex-grow">
                  <h3 className="font-semibold">{productData.title}</h3>

                  <p className="text-sm text-gray-500">
                    {productData.description?.slice(0, 80)}...
                  </p>

                  <p className="text-green-600 font-bold mt-2">
                    ₹{productData.price}
                  </p>

                  <p className="text-sm mt-1">Qty: {quantity}</p>

                  <button
                    onClick={(event) => {
                      event.stopPropagation();
                      removeProductFromcart(item.id);
                    }}
                    className="text-red-500 text-sm mt-2 self-start"
                  >
                    Remove
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="border p-5 rounded-lg shadow-sm bg-white h-fit">
          <h2 className="text-lg font-semibold mb-4">Price Details</h2>

          {cartProductsData.map((item, index) => {
            if (!item.productData) return null;

            return (
              <div key={item.id} className="flex justify-between text-sm mb-2">
                <span>
                  {item.productData.title} × {item.quantity}
                </span>
                <span>₹{item.productData.price * item.quantity}</span>
              </div>
            );
          })}

          <hr className="my-3" />

          <div className="flex justify-between font-bold">
            <span>Total Amount</span>
            <span>₹{totalAmount}</span>
          </div>

          <button className="w-full mt-4 bg-blue-600 text-white py-2 rounded-lg">
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
