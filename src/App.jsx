
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import AboutMe from './components/AboutMe'
import "./App.css"
const App = () => {
  return (
    <div className='app-body w-[100%]'>
        <Navbar/>
        <Hero/>
        <AboutMe/>
    </div>
  )
}

export default App
