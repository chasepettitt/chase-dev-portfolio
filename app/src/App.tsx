
import Header from './components/header/header'
import Hero from './components/hero/hero'
import About from './components/about/about'
import Projects from './components/projects/projects'
import Contact from './components/contact/contact'
import Footer from './components/footer/footer'
import './App.css'

function App() {
  return (
    <>
      <Header />

      <main id="main-content" tabIndex={-1}>
        <div id="home" />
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
