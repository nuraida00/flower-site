import { createBrowserRouter } from "react-router-dom";
import Layout from "./components/Layout/Layout";
import Home from "./pages/Home";
import WishList from "./pages/WishList";
import Feedback from "./pages/Feedback";
import Deliver from "./pages/Deliver";
import Cart from "./pages/Cart";
import CategoryPage from "./pages/CategoryPage";
import Search from "./pages/Search";
import ProductDetail from "./pages/ProductDetail";
import Placinganorder from "./pages/Placinganorder";
import Registr from "./pages/Registr";

const myRouter = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "wishlist",
        element: <WishList />,
      },
      {
        path: "cart",
        element: <Cart />,
      },
      {
        path: "deliver",
        element: <Deliver />,
      },
      {
        path: "feedback",
        element: <Feedback />,
      },

      {
        path: "category/:categoryName",
        element: <CategoryPage />,
      },
      {
        path: "search",
        element: <Search />,
      },

      {
        path: "product/:id",
        element: <ProductDetail />,
      },
      {
        path: "order",
        element: <Placinganorder/>
      },
      {
        path: "register",
        element: <Registr/>
      }
    ],
  },
  {
    path: 'cate'
  }
]);
export default myRouter;
