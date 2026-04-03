import { createSlice } from "@reduxjs/toolkit";
import { act } from "react";

const savedCart = JSON.parse(localStorage.getItem("cart")) || {};

const initialState = {
  screenProducts: [],
  cartProducts: savedCart,
};

export const ProductSlice = createSlice({
  name: "Product",
  initialState,
  reducers: {
    setScreenProducts: (state, action) => {
      state.screenProducts = action.payload;
    },

    setCartProducts: (state, action) => {
      const productId = action.payload;
      if (state.cartProducts[productId]) {
        state.cartProducts = {
          ...state.cartProducts,
          [productId]: {
            quantity: state.cartProducts[productId].quantity + 1,
          },
        };
      } else {
        state.cartProducts = {
          ...state.cartProducts,
          [productId]: {
            quantity: 1,
          },
        };
      }

      localStorage.setItem("cart", JSON.stringify(state.cartProducts));
    },
    removeCartProducts: (state, action) => {
      const productId = action.payload;

      if (state.cartProducts[productId]) {
        const currentQty = state.cartProducts[productId].quantity;

        if (currentQty > 1) {
          state.cartProducts = {
            ...state.cartProducts,
            [productId]: {
              quantity: currentQty - 1,
            },
          };
        } else {
          const updatedCart = { ...state.cartProducts };
          delete updatedCart[productId];
          state.cartProducts = updatedCart;
        }

        // Update localStorage
        localStorage.setItem("cart", JSON.stringify(state.cartProducts));
      }
    },
  },
});

export const { setScreenProducts, setCartProducts, removeCartProducts } =
  ProductSlice.actions;

export default ProductSlice.reducer;
