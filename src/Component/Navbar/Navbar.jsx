import NavbarBanner from "./NavbarBanner/NavbarBanner";
import NavbarBelt from "./NavbarBelt/NavbarBelt";
import './Navbar.css';


const Navbar = () => {
    return(
        <div className="navbar">
            <NavbarBelt/>
            <NavbarBanner/>
        </div>
    );
}

export default Navbar;