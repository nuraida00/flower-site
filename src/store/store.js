// import { configureStore } from "@reduxjs/toolkit";
// import wishlistReducer from "./wishList/WishListSlice";

// export const store = configureStore({
//   reducer: {
//     wishlist: wishlistReducer,
//   },
// });

import { configureStore } from "@reduxjs/toolkit";
import wishlistReducer from "./wishList/WishListSlice";
import cartReducer from "./cart/cartSlice";

export const store = configureStore({
  reducer: {
    wishlist: wishlistReducer,
    cart: cartReducer,
  },
});

