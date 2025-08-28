import "./header.css"
import Logo from "/assets/shared/desktop/logo.svg"
import CartLogo from "/assets/shared/desktop/icon-cart.svg"
import { useNavigate } from "react-router"

const Header = () => {
    const navigate = useNavigate();

    return ( 
        <header>
            <div className="header-div">
                <img src={Logo} alt="logo" />
                <img src={CartLogo} alt="cart" className="cart-logo"/>
            </div>
            <div className="menu">
                <h1 onClick={() => navigate("/Home")}>HOME</h1>
                <h1 onClick={() => navigate("/Headphones")}>HEADPHONES</h1>
                <h1 onClick={() => navigate("/Speakers")}>SPEAKERS</h1>
                <h1 onClick={() => navigate("/Earphones")}>EARPHONES</h1>
            </div>
        </header>
    );
}
 
export default Header;