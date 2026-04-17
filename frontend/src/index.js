import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";

import { createBrowserRouter, RouterProvider } from "react-router-dom";

import App from "./App";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Medicines from "./pages/Medicines";
import Cart from "./pages/Cart";
import Admin from "./pages/Admin";

import CartProvider from "./pages/CartContext";
const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,  
    children: [
      { path: "/", 
        element: <Home />
     },

      { path: "login",
         element: <Login /> 
      },
      { path: "register",
         element: <Register /> 
        },
      { path: "medicines", 
        element: <Medicines />
       },
      { path: "cart",
         element: <Cart />
         },
      { path: "admin",
         element: <Admin /> 
        },
      { path: "*",
         element: <h1>Page Not Found</h1>
         },
    ],
  },
]);

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <React.StrictMode>

   
    <CartProvider>
      <RouterProvider router={router} />
    </CartProvider>

  </React.StrictMode>
);

