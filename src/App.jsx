import React from 'react'
import About from './data/About'
import Home from './data/Home'
import Navbar from './components/Navbar'
import Footer from './components/Footer';
import {
  BrowserRouter as Router,
  Routes,
  Route
} from "react-router-dom";
import Content from './data/content';

const App = () => {
  return (
    <div>
      <Router>
        <Navbar />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/about' element={<About />} />
          <Route path='/contact' element={<Content />} />
        </Routes>
        
        <Footer />
      </Router>
    </div>
  )
}

export default App
