import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Manifesto from './components/Manifesto'
import History from './components/History'
import Mission from './components/Mission'
import Values from './components/Values'
import Partners from './components/Partners'
import Gallery from './components/Gallery'
import News from './components/News'
import Feirinha from './components/Feirinha'
import Join from './components/Join'
import Footer from './components/Footer'
import CookieBanner from './components/CookieBanner'
import FloatingWhatsapp from './components/FloatingWhatsapp'

export default function App() {
  return (
    <>
      <a className="skip" href="#quem-somos">
        Ir para o conteúdo
      </a>
      <Header />
      <main>
        <Hero />
        <About />
        <Manifesto />
        <History />
        <Mission />
        <Values />
        <Partners />
        <Gallery />
        <News />
        <Feirinha />
        <Join />
      </main>
      <Footer />
      <CookieBanner />
      <FloatingWhatsapp />
    </>
  )
}
