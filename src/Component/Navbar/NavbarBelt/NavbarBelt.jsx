import './NavbarBelt.css';
import amazonlogo from '../../../assets/amazonlogo2.png';
import india from '../../../assets/india.png';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import ArrowDropDownTwoToneIcon from '@mui/icons-material/ArrowDropDownTwoTone';
import SearchIcon from '@mui/icons-material/Search';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { Link } from 'react-router-dom';

import { useSelector, useDispatch } from 'react-redux';

const NavbarBelt = () => {

    const cartItems = useSelector((state) => state.cart.items) 


    return(
        <div className='navbarBelt'>
            <div className='leftNavBelt'>
              <Link to={'/'} className='leftNavBeltlogo'>
              <img className='amazonLogoNavbar' src={amazonlogo} alt="amazonlogo" />
              <span className='navbar_inLogo'>.in</span>
              </Link>

              <div className='nevbarBeltLocation'>
                <div className='navbarBeltLocationimg'>
                  <LocationOnOutlinedIcon className='LocationOnOutlinedImgIcon' sx={{fontSize: "22px"}} />
                </div>
                <div className='navbarBeltLocationPlace'>
                  <div className='navbarBeltLocationTop'>Delivering to Delhi 110001</div>
                  <div className='navbarBeltLocationButtom'>Update Location</div>
                </div>
              </div>
            </div>
            <div className='navbarBeltSearchBox'>
              <div className='navbarBeltSearchDiv'>
                <div className='navbarBeltSearchBoxAll'>
                  <div className='navbarBeltSearchBoxAllText'>All</div>
                  <ArrowDropDownTwoToneIcon sx={{ fontSize: "20px", color: "#5e5d5d" }} />
                </div>

                <input type="text" className='navbarBeltInputSearchBox' placeholder='Search Amazon.in' />

                <div className='SearchIconNavbarBelt'>
                  <SearchIcon sx={{ fontSize: "26px" }} className='searchIconNavbarBeltIcon'/>
                </div>


              </div>
            </div>
            <div className='rightSideNavbarBelt'>  
              <div className='indiaFlagCode'>
                <img src={india} className='indiaFlag' />
                <div className='indiaCodeNavbarBelt'>EN 
                  <ArrowDropDownTwoToneIcon sx={{fontSize: 16, marginTop: 1,  marginLeft: -0.4 }} 
                  className='indiaCodeNavbarBeltDrp' /></div>
              </div>
              
              <div className='helloSignInNavbarBelt'>
                <div className='helloTopNavbarBelt'>Hello, User</div>
                <div className='indiaCodeNavbarBelt'>Accounts & Lists</div>
              </div>

              <div className='helloSignInNavbarBelt'>
                <div className='helloTopNavbarBelt'>Returns</div>
                <div className='indiaCodeNavbarBelt'>& Orders</div>
              </div>

              <Link to={'/Cart'} className='helloSignInNavbarBelt'>
                <span className='cartItemNumberNavbarBelt'>{cartItems.length}</span>
                <div className='helloTopNavbarBelt'>
                <ShoppingCartIcon /> <span className='cartTitle'>Cart</span></div>
              </Link>

            </div>
        </div>
    );
}

export default NavbarBelt;