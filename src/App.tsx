import { About } from './components/About'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Nav } from './components/Nav'
import { Projects } from './components/Projects'
import { useLanguage } from './context/LenguageContext'

function App() {
  const { lang } = useLanguage()

  return (
    <>
      <Nav />
      <main id="conteudo" key={lang} className="fade-in">
        <Hero />
        <Projects />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
