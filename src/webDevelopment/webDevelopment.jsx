import HeroBanner from "./Herobanner"
import Header from "../header"
import Footer from "../footer"
import ProductExperience from "../serviceKit/ProductExperience"

export default function WebDevelopment(){
     return(
        <>
        <Header/>
        <HeroBanner/>
        <ProductExperience kind="webdevelopment"/>
        <Footer/>
        </>
     )
}
