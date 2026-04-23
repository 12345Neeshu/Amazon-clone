import './Products.css';
import StarRateIcon from '@mui/icons-material/StarRate';
import StarBorderIcon from '@mui/icons-material/StarBorder';
import productDetail from './products.json'
import { useSelector, useDispatch } from 'react-redux';
import { addToCart } from '../../redux/Actions/Actions';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


const Products = () => {


    const dispatch = useDispatch();
    const cardItem = useSelector((state) => state.cart.items);
const handleAddToCart = (item) => {
    toast.success("Successfully Added in Cart", {
        position: "bottom-right"
    });
        dispatch(addToCart(item));
}

    return (
        <div className='productPage'>
            <div className='productTopBanner'>
                <div className='productTopBannerItems'>
                    Electronics
                </div>
                <div className='productTopBannerItemsSubMenu'>Mobiles & Accessories</div>
                <div className='productTopBannerItemsSubMenu'>Laptops & Accessories</div>
                <div className='productTopBannerItemsSubMenu'>TV & Home Entertairment</div>
                <div className='productTopBannerItemsSubMenu'>Audio</div>
                <div className='productTopBannerItemsSubMenu'>Cameras</div>
                <div className='productTopBannerItemsSubMenu'>Computer Peripherals</div>
                <div className='productTopBannerItemsSubMenu'>Smart Technology</div>
                <div className='productTopBannerItemsSubMenu'>Musical Instruments</div>
                <div className='productTopBannerItemsSubMenu'>Office & Stationary</div>
            </div>

            <div className='productsPageMain'>
                <div className='productsPageMainLeftCategiry'>
                    <div className='productsPageMainLeftCategiryTitle'>Category</div>
                    <div className='productsPageMainLeftCategiryContent'>
                        <div className='productsPageMainLeftCategiryTitleContent'>Computers & Accessories</div>
                        <div className='productsPageMainLeftCategiryContentSub'>Macbooks</div>
                        <div className='productsPageMainLeftCategiryContentSub'>Amazon Prime</div>
                        <div className='productsPageMainLeftCategiryContentSub'>Average Customer Review</div>

                        <div className='ratingLeftBox'>
                            <StarRateIcon sx={{ fontSize: "20px", color: "#febd69" }} />
                            <StarRateIcon sx={{ fontSize: "20px", color: "#febd69" }} />
                            <StarRateIcon sx={{ fontSize: "20px", color: "#febd69" }} />
                            <StarRateIcon sx={{ fontSize: "20px", color: "#febd69" }} />
                            <StarBorderIcon sx={{ fontSize: "20px", color: "#febd69" }} />
                            <div className='andUp'>& Up</div>
                        </div>

                        <div className='ratingLeftBox'>
                            <StarRateIcon sx={{ fontSize: "20px", color: "#febd69" }} />
                            <StarRateIcon sx={{ fontSize: "20px", color: "#febd69" }} />
                            <StarRateIcon sx={{ fontSize: "20px", color: "#febd69" }} />
                            <StarBorderIcon sx={{ fontSize: "20px", color: "#febd69" }} />
                            <StarBorderIcon sx={{ fontSize: "20px", color: "#febd69" }} />
                            <div className='andUp'>& Up</div>
                        </div>

                        <div className='ratingLeftBox'>
                            <StarRateIcon sx={{ fontSize: "20px", color: "#febd69" }} />
                            <StarRateIcon sx={{ fontSize: "20px", color: "#febd69" }} />
                            <StarBorderIcon sx={{ fontSize: "20px", color: "#febd69" }} />
                            <StarBorderIcon sx={{ fontSize: "20px", color: "#febd69" }} />
                            <StarBorderIcon sx={{ fontSize: "20px", color: "#febd69" }} />
                            <div className='andUp'>& Up</div>
                        </div>

                        <div className='ratingLeftBox'>
                            <StarRateIcon sx={{ fontSize: "20px", color: "#febd69" }} />
                            <StarBorderIcon sx={{ fontSize: "20px", color: "#febd69" }} />
                            <StarBorderIcon sx={{ fontSize: "20px", color: "#febd69" }} />
                            <StarBorderIcon sx={{ fontSize: "20px", color: "#febd69" }} />
                            <StarBorderIcon sx={{ fontSize: "20px", color: "#febd69" }} />
                            <div className='andUp'>& Up</div>
                        </div>

                        <div className='productsPageMainLeftCategiryContentSub'>Amazon Prime</div>
                        <div className='productsPageMainLeftCategiryContentSub'>Average Customer Review</div>

                        <div className='productsPageMainLeftCategiryContentSub'>Amazon Prime</div>
                        <div className='productsPageMainLeftCategiryContentSub'>Average Customer Review</div>

                        <div className='productsPageMainLeftCategiryContentSub'>Amazon Prime</div>
                        <div className='productsPageMainLeftCategiryContentSub'>Average Customer Review</div>

                        <div className='productsPageMainLeftCategiryContentSub'>Amazon Prime</div>
                        <div className='productsPageMainLeftCategiryContentSub'>Average Customer Review</div>


                    </div>
                </div>


                <div className='productsPageMainRight'>
                    <div className='productsPageMainRightTopBanner'>
                        1-5 of f results for <span className='productsPageMainRightTopBannerSpan'>Macbooks</span>
                    </div>

                    <div className='ItemsImgeProductPage'>

                        {
                            productDetail.product.map((item, index) => {
                                return (
                                    <div className='ItemsImgeProductPageOne' key={item.id}>
                                        <div className='imageBlockItemsProductPageOne'>
                                            <img src={item.imageUrl} className='productImgeProduct' />
                                        </div>
                                        <div className='productNameProduct'>
                                            <div>{item.name}</div>
                                            <div className='productNameProductRating'>
                                                <StarRateIcon sx={{ fontSize: "16px", color: "#febd69" }} />
                                                <StarRateIcon sx={{ fontSize: "16px", color: "#febd69" }} />
                                                <StarRateIcon sx={{ fontSize: "16px", color: "#febd69" }} />
                                                <StarRateIcon sx={{ fontSize: "16px", color: "#febd69" }} />
                                                <StarBorderIcon sx={{ fontSize: "16px", color: "#febd69" }} />
                                            </div>
                                            <div className='priceProductDetailPage'>
                                                <div className='currencyText'>₹</div>
                                                <div className='rateHomeDetail'>
                                                    <div className='rateHomeDetailPrice'>{item.price}</div>
                                                    <div className='addToBasketBtn' onClick={() => handleAddToCart(item)}>Add To Cart</div>
                                                </div>
                                            </div>
                                            <div className='offProductPage'>Upto 10% off on select cards</div>
                                            <div className='freeDeliveryHomePage'>Free Delivery By Amazon</div>

                                        </div>

                                    </div>
                                );
                            })
                        }

                    </div>

                </div>
            </div>
            <ToastContainer/>
        </div>
    );
}

export default Products;