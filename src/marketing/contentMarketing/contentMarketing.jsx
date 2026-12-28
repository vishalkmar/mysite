import Header from "../../header"
import Footer from "../../footer"
import HeroContentMarketingBanner from "./contentmarketingbanner"
import ContentExperience from "./ContentExperience"
import AnswerSection from "../../serviceKit/AnswerSection";

export default function ContentMarketing(){
     return(
        <>
        <Header/>
        <HeroContentMarketingBanner/>
        <ContentExperience/>
        <AnswerSection />
        <Footer/>
        </>
     )
}
