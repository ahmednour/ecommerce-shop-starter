import React from 'react';
// import react router dom
import { BrowserRouter as Router  , Route  , Routes} from 'react-router-dom';
// import pages
import Home from './pages/Home.js';
import ProductDetails from './pages/ProductDetails'
//import components
import Sidebar from './components/Sidebar';
import Header from './components/Header'
import Footer from './components/Footer'
const App = () => {
  return <div className='overflow-hidden'>
    <Router>
      {/* import Header components  */}
      <Header/>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/product/:id" element={<ProductDetails/>} />
      </Routes>
      {/* import sidebar components */}
      <Sidebar/>
      {/* import Footer components */}
      <Footer/>
    </Router>
  </div>;
};

export default App;
