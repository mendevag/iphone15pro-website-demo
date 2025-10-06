import Features from "./components/Features"
import Footer from "./components/footer"
import Hero from "./components/hero"
import Highlights from "./components/highlights"
import HowItWorks from "./components/howItWorks"
import ModelController from "./components/ModelController"
import Navbar from "./components/Navbar"
import * as Sentry from "@sentry/react"

const App = ()=> {


  return (
    
    <main className="bg-black">
      <Navbar/>
      <Hero/>
      <Highlights/>
      <ModelController/>
      <Features />
      <HowItWorks />
      <Footer/>
    </main>
  )
}

export default Sentry.withProfiler(App);
