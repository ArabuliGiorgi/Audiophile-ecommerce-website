import React, { useEffect } from 'react'
import './App.css'
import { Outlet, useLocation, useNavigate } from 'react-router';
const Header = React.lazy(() => import("./components/header/header"));
const Footer = React.lazy(() => import("./components/footer/footer"));

const pageLinks: string[] = [
  "/Headphones",
  "/Speakers",
  "/Earphones"
];

function App() {
  const location = useLocation();
  const pathname = location.pathname;
  const navigate = useNavigate();
  useEffect(() => {
    for(const element of pageLinks){
      if(element.toLocaleLowerCase() === pathname.toLowerCase()){
        navigate(element);
        return;
      }
    }
    navigate("/Home");
  }, [navigate, pathname])

  return (
    <>
      <Header />
      <Outlet />
      <Footer />
    </>
  )
}

export default App