import Header from "../../header"
import Footer from "../../footer"
import DigitalMarketingHeroBanner from "./digitalmarketingbanner"
import DigitalExperience from "./DigitalExperience"
import AnswerSection from "../../serviceKit/AnswerSection";

export default function DigitalMarketing(){
     return(
        <>
        <Header/>
        <DigitalMarketingHeroBanner/>
        <DigitalExperience/>
        <AnswerSection />
        <Footer/>
        </>
     )
}
