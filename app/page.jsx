import Image from "next/image";
import Footer from "./components/footer/page";
import Header from "./components/header/page";
import Top_products from "./components/top_products/page";
import Category from "./components/categories/page";
import ProductShowcase from "./components/productShowcase/page";
import Collection from "./components/collection/page";
import ImagePage from "./components/imagePage/page";
import ShopByOccasion from "./components/ShopByOccasion/page";
import Text from "./components/text/page";
import SilverCollection from "./components/silverCollection/page";
import InfoRow from "./components/infoRow/page";
import DropdownNavbar from "./dropdownNavbar/page";
import ImageSlider from "./components/imageSlider/page";
import ImageSlider2 from "./components/imageSlider2/page";
import MovingText from "./components/movingText/page";
import MovingText2 from "./components/movingText2/page";
import VideoSection from "./components/videoSection/page";


export default function Home() {
  return (
   <>
   <div className="bg-white">

   <h1 className="text-white text-center">  
    {/* Its a main page */}
    <Header/>
    <DropdownNavbar/>
    <ImageSlider/>
    <Top_products/>
    <Category/>
    <MovingText/>
    <VideoSection/>
    <ProductShowcase/>
    <MovingText2/>
    <SilverCollection/>
    <ImageSlider2/>
    <Collection/>
    <ImagePage/>/
    <ShopByOccasion/>
    <Text/>
    <InfoRow/>
    <Footer/>
   </h1>
   </div>
   </>
  );
}