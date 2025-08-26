import "./header.css"
import Logo from "/assets/shared/desktop/logo.svg"
import CartLogo from "/assets/shared/desktop/icon-cart.svg"

const Header = () => {
    return ( 
        <header>
            <div className="header-div">
                <img src={Logo} alt="logo" />
                <img src={CartLogo} alt="cart" className="cart-logo"/>
            </div>
            <div className="menu">
                <h1>HOME</h1>
                <h1>HEADPHONES</h1>
                <h1>SPEAKERS</h1>
                <h1>EARPHONES</h1>
            </div>
        </header>
    );
}
 
export default Header;