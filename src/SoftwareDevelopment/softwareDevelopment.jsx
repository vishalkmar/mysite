import Header from "../header"
import Footer from "../footer"
import GalaxyHeroBanner from "./banner"
import ProductExperience from "../serviceKit/ProductExperience"
import AnswerSection from "../serviceKit/AnswerSection";

export default function SoftwareDevelopment(){
     return(
        <>
        <Header/>
        <GalaxyHeroBanner/>
        <ProductExperience kind="softwaredevelopment"/>
        <AnswerSection />
        <Footer/>
        </>
     )
}
