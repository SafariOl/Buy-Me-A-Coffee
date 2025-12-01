import gsap from "gsap"
import { ScrollSmoother, ScrollTrigger, SplitText } from "gsap/all"
import Hero from "./components/Hero"
import NavBar from "./components/NavBar"

gsap.registerPlugin(SplitText, ScrollTrigger, ScrollSmoother)

export default function App() {
  return (
    <main>
      <NavBar />
      <Hero/>
    </main>
  )
}
