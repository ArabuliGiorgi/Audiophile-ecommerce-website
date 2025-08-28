import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import React from 'react'
import './index.css'
import App from './App.tsx'
import { createBrowserRouter, RouterProvider } from 'react-router'
const Home = React.lazy(() => import("./components/Home/home.tsx"));
const Page = React.lazy(() => import("./components/ProductPage/Page.tsx"));

const router = createBrowserRouter([
  {
    path: "/",
    element: <App/>,
    children: [
      {
        path: "/Home",
        element: <Home />
      },
      {
        path: "/:pagename",
        element: <Page />
      }
    ]
  }
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
)
