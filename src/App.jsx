import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { Layout } from './Pages/Layout'
import Home from './MainPages/Home'
import { Aboutus } from './MainPages/Aboutus'
import { PropertyApp } from './MainPages/PropertiyApp'
import { GalleryApp } from './MainPages/GallaryApp'
import { BlogApp } from './MainPages/BlogApp'
import { ContactApp } from './MainPages/ContactApp'
import { SellPropertyForm } from './Pages/Sellproperty'



function App() {
  const routers = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,

      children: [
        {
          path: "/",
          element: <Home />
        },
        {
          path: "about",
          element: <Aboutus />
        },
        {
          path: "property",
          element: <PropertyApp />
        },
        {
          path: "gallery",
          element: <GalleryApp />
        },
        {
          path: "blog",
          element: <BlogApp />
        },
        {
          path: "contact",
          element: <ContactApp />
        },
        {
          path: "sellproperty",
          element: <SellPropertyForm />
        },
      ]
    },
  ])
  return (
    <RouterProvider router={routers} />
  )
}
export { App }
