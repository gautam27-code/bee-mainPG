import './styles/navbar.css'
import './styles/hero.css'
import './styles/addLostItem.css'
import './styles/LostItems.css'

import Navbar from './layouts/navbar'
import Hero from './layouts/Hero'
import AddLostItem from './components/addLostItem'
import LostItems from './components/lostItems'
// import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';

function App() {

  return (
    <>
        <Navbar />
        <Hero /> 
    </>
  );
}

export default App;
