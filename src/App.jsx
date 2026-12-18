import React from 'react';
import Home from './components/Home.jsx';
import NavbarCom from './components/NavbarCom.jsx';
import About from './components/About.jsx';
import Projects from './components/Projects.jsx';
import Skills from './components/Skills.jsx';
import './bootstrap.min.css';
import Contact from './components/Contact.jsx';


function App() {
  return (
    <>
      <NavbarCom/>
      <Home/>
      <Skills/>
      <Projects/>
      <Contact/>
    </>
  );
}

export default App;