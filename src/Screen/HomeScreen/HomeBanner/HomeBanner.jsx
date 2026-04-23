import './HomeBanner.css';
import homeBannerItemProduct from '../../../homeProduct.json';

const HomeBanner = () => {
    return (
        <div className="homeBanner">
            <img className="homeBannerimg" src="https://images-eu.ssl-images-amazon.com/images/G/31/img23/Beauty/GW/yesbank/makeup_PC._CB796616147_.png" />
            <div className="grayBackgroundBanner"></div>

            <div className='homeBannerItemDiv'>

                {
                    homeBannerItemProduct.product.map((item, ind) => {
                        return (
                            <div className='homeBannerItemDivCard'>
                                <div className='homeBannerItemDivCardtitle'>{item.itemTitle}</div>
                                <div className='imgHomeBannerItemDivCard'>

                                    {
                                        item.imgs.map((it, ind) => {
                                            return (
                                                <div className='imgBannerHomeDiv'>
                                                    <img className='imgBannerHomeDivImg' src={it} />
                                                    <div className='imgBannerImgHome'>Figurines, vases & more</div>
                                                </div>
                                            );
                                        })
                                    }


                                </div>

                                <div className='seeMoreHomeBanner'>See More</div>
                            </div>
                        );
                    })
                }


            </div>

        </div>
    );
}

export default HomeBanner;