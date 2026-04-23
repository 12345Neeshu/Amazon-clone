import HomeBanner from './HomeBanner/HomeBanner';
import HomeDetails from './HomeDetails/HomeDetails';
import './HomeScreen.css';

const HomeScreen = () => {
    return (
        <div className="homeScreen">
        <HomeBanner/>
        <HomeDetails/>
        </div>
    );
}

export default HomeScreen;