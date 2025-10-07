import { createBrowserRouter } from "react-router";
import Homelayout from "../Layout/Homelayout";
import Login from "../pages/Login";
import Signup from "../pages/Signup";
import Addbook from "../pages/Addbook";
import Home from "../pages/Home";
import BookDetails from "../pages/BookDetails";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Homelayout/>,
    children: [
      {
          index: true,
          element: <Home/>
      },
        {
            path: "/login",
            element: <Login/>
        },
        {
            path: "/signup",
            element: <Signup/>
        },
        {
            path: "/add-book",
            element: <Addbook/>
        },
        {
            path: "/books/:id",
            element: <BookDetails/>,
            loader: () => fetch("http://localhost:5000/api/books")
        }
    ]
  },
]);