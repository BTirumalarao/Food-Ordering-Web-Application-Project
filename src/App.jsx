import React, { useState } from 'react';
import Navbar from './Navbarsection/Navbar';
import Home from './Homepage/Home';
import Menu from './Menulist/Menu';
import FoodMenu from './Menulist/FoodMenu';
import { Routes,Route } from 'react-router-dom';
import Signup from './signin-page/Signup';
import Login from './signin-page/Login';
import Cart from './components/Cart';
import Footer from './Footer/Footer';
import AppDownload from './App-download/AppDownload';
import DisplayFooditems from './Menulist/DisplayFooditems'


function App() {
  const [category,setCategory]= useState(null);
  const [cart, setCart] = useState([]);

  const addToCart = (item) => {
    setCart([...cart, item]);
  };
  
  return (
    <div> 
      <Navbar count={cart.length} />
      <Routes>        
            <Route path="/cart" element={<Cart cart={cart} />} /> 
            <Route path='/signup' element={ <Signup />} >     </Route>
            <Route path='/login' element={ <Login />} >     </Route>
              {/* Default page */}
                  <Route path="/" element={<Home />} />
                  <Route path="/" element={<Menu />} />
                  <Route path="/" element={<Footer />} />
             {/* Home nav click */}
               <Route path="/home" element={<Home />} />
               <Route path="/footer" element={ <Footer />} />          
      </Routes> 
      
      {/* Menu realted */}
              <Menu setCategory={setCategory} />
      {/* default items display */}
              {category===null && <DisplayFooditems addToCart={addToCart}/>}
      {/* image click and open related details */}
              {category!==null && (
                   <FoodMenu category={category}   addToCart={addToCart}/>
               )}
     
        <FoodMenu setCategory={setCategory}/>  
        <AppDownload />
        <Footer />   

    </div>
  )
}

export default App

