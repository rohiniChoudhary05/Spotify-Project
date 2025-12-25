import React from 'react'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import AuthPage from '../Page/AuthPage';

const AppRouter = () => {

    const router = createBrowserRouter([
        {
          path: "/",
          element: <AuthPage/>
        }
    ])
  return  <RouterProvider router={router}/>
  
}

export default AppRouter