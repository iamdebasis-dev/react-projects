import { useState } from 'react'
import Navbar from "./components/Navbar";



import './App.css'
import PRODUCTS from './product';

function App() {
  const[cartItems, setCartItems] = useState([]);
  const [ searchQuery, setSearchQuery] = useState('');

  const filteredProducts = PRODUCTS.filter((product)=>
    product.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  

  return (
    <>
      <div className='max-w-2xl m-0 p-2.5'>
        <Navbar cartCount={cartItems.length}/>
        </div>
    </>
  )
}

export default App
