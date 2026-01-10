
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import AboutMe from './components/AboutMe'
import Skills from './components/Skills'
import "./App.css"
import Projects from './components/Projects'
import ContactMe from './components/ContactMe'

const App = () => {
  return (
    <div className='app-body w-full'>
        <Navbar/>
        <Hero/>
        <AboutMe/>
        <Skills/>
        <Projects/>
        <ContactMe/>
    </div>
  )
}

export default App
