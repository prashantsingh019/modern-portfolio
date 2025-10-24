
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import AboutMe from './components/AboutMe'
import Skills from './components/Skills'
import "./App.css"

const App = () => {
  return (
    <div className='app-body w-full'>
        <Navbar/>
        <Hero/>
        <AboutMe/>
        <Skills/>
    </div>
  )
}

export default App
