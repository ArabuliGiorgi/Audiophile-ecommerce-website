import React from 'react'
import './App.css'
import { Outlet } from 'react-router';
const Header = React.lazy(() => import("./components/header/header"));
const Footer = React.lazy(() => import("./components/footer/footer"));

function App() {
  return (
    <>
      <Header />
      <Outlet />
      <Footer />
    </>
  )
}

export default App