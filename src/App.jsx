import Home from "./components/Home";
import About from "./components/About";
import Navbar from "./components/Navbar";
import Contact from "./components/Contact";
import Authform from './components/Authform';
import Contributors from './components/Contributors'; 
import Menu from './components/Menu'; 
import "./App.css";
import React from 'react'
import { Routes ,Route } from "react-router-dom"
import Chatbot from "./components/Chatbot";
function App() {
  return (
    <div className="App">
    <Navbar/>
  
    <Routes>
        <Route>
            <Route path = "/" element = {<Home />}/>
            <Route path = "/about" element = {<About />}/>
            <Route path = "/contact" element = {<Contact />}/>
            <Route path = "/auth" element = {<Authform />}/>
            <Route path = "/contributors" element = {<Contributors />}/>
            <Route path = "/menu" element = {<Menu />}/>
            <Route path = "/chatbot" element = {<Chatbot/>}/>
        </Route>
    </Routes>
    </div>
  )
}


export default App



