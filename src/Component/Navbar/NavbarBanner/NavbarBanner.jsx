import './NavbarBanner.css';
import MenuIcon from '@mui/icons-material/Menu';
import { Link } from 'react-router-dom';

const NavbarBanner = () => {

    const Option = [{"name": "Fresh"}, {"name": "Amazon miniT"}, {"name": "Sell"}, {"name": "Best Sellers"}, {"name": "Today's Deals"}, {"name": "Mobiles"}, {"name": "Electronics"}, {"name": "Prime"}, {"name": "Customer Service"}, {"name": "Fashion"}, {"name": "Home & Kitchen"}]

    return(
     <div className='navbarBanner'>
        <div className='navbarBannerOptionLeft'>

        <div className='optionsNavbarBanner'>
          <MenuIcon sx={{ fontSize: "24px" }}/>  
          <div className='allOptionsNavbarBanner'>All</div>
        </div>

    {
        Option.map((item, index) => {
            return (
              <Link to={'/Products'} className='optionsNavbarBanner' key={index}>
              <div className='allOptionsNavbarBanner'>{item.name}</div>
              </Link>
            );
        })
    } 
        

        </div>
     </div>
    );
}

export default NavbarBanner;