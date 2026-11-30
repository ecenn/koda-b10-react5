// import { useState } from 'react'

import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Feed from "./pages/Feed"
import Article from "./pages/Article"

const router = createBrowserRouter([
  { path: "/", element: <Feed /> },
  { path: "/:username/:title", element: <Article /> }
])

function App() {
  return (
    <>
      <RouterProvider router={router} />
    </>
  )
}

export default App
