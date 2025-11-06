import Image from "next/image";
import Footer from "./components/footer/page";
import Header from "./components/header/page";
import Top_products from "./components/top_products/page";
import Category from "./components/categories/page";
import ProductShowcase from "./components/productShowcase/page";


export default function Home() {
  return (
   <>
   <h1 className="text-red-200 text-center">  
    {/* Its a main page */}
    <Header/>
    <Top_products/>
    <Category/>
    <ProductShowcase/>
    <Footer/>
   </h1>
   </>
  );
}