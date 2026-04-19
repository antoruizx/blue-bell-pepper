import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Portfolio from "@/components/Portfolio";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
 return (
   <>
    <Navbar/>
    <Hero/>
    <Services/>
    <Process/>
    <Portfolio />
    <CTA />
    <Footer />
   </>
 )
}