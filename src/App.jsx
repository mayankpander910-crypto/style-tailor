import useSplitTitles from './hooks/useSplitTitles.js'
import Preloader from './components/layout/Preloader.jsx'
import Header from './components/layout/Header.jsx'
import MenuOverlay from './components/layout/MenuOverlay.jsx'
import Footer from './components/layout/Footer.jsx'
import HeroMedia from './components/sections/HeroMedia.jsx'
import Intro from './components/sections/Intro.jsx'
import AtelierFilm from './components/sections/AtelierFilm.jsx'
import Values from './components/sections/Values.jsx'
import Commissions from './components/sections/Commissions.jsx'
import Disciplines from './components/sections/Disciplines.jsx'
import AtelierGallery from './components/sections/AtelierGallery.jsx'
import Testimonials from './components/sections/Testimonials.jsx'
import Team from './components/sections/Team.jsx'
import Contact from './components/sections/Contact.jsx'
import Journal from './components/sections/Journal.jsx'
import Press from './components/sections/Press.jsx'
import Faq from './components/sections/Faq.jsx'

export default function App() {
  useSplitTitles()
  return (
    <>
      <Preloader />
      <Header />
      <MenuOverlay />
      <main id="top">
        <HeroMedia />
        <Intro />
        <AtelierFilm />
        <Values />
        <Commissions />
        <Disciplines />
        <AtelierGallery />
        <Testimonials />
        <Team />
        <Contact />
        <Journal />
        <Press />
        <Faq />
      </main>
      <Footer />
    </>
  )
}
