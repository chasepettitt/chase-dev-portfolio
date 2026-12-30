
import Header from './components/header/header'
import Hero from './components/hero/hero'
import About from './components/about/about'
import './App.css'

function App() {
  return (
    <>
      <Header />

      <main id="home">
        <Hero />
        <About />
      </main>
    </>
  )
}

export default App
