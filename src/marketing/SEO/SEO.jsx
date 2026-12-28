import Header from "../../header"
import Footer from "../../footer"
import SeoNorenHero from "./SeoNorenHero"
import SeoExperience from "./SeoExperience"
import AnswerSection from "../../serviceKit/AnswerSection";

export default function SEO(){
     return(
        <>
        <Header/>
        <SeoNorenHero/>
        <SeoExperience/>
        <AnswerSection />
        <Footer/>
        </>
     )
}
