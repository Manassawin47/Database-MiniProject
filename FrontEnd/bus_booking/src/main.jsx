import React, { lazy, Suspense } from "react";
import './index.css' 
import ReactDOM from 'react-dom/client'
const Home = lazy(() => import("./HomePage"));
const Login = lazy(() => import("./LoginPage"));
const BookingPage = lazy(() => import("./BookingPage"));
const Booking = lazy(() => import("./BookingForm"));
import PrivateRoute from './privateRoute.jsx';

import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home/>
  },
  {
    path: "/Login",
    element: <Login/>
  },
  {
    path: "/BookingPage",
    element: <BookingPage />
  },
  {
    path: "/Booking",
    element: <PrivateRoute><Booking /></PrivateRoute>
  },
  
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Suspense fallback={<div>Loading...</div>}>
      <RouterProvider router={router} />
    </Suspense>
  </React.StrictMode>
);