import React, { useState } from 'react';
import clothes from "../data/products"
import Header from './Header';
import Footer from './Footer';
import { CartContext } from '../Features/ContextProvider';
import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';


const SearchComponent = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const { cart, dispatch } = useContext(CartContext);
    const [searchdiv, Setsearchdiv] = useState(false);
      const navigateto = useNavigate();

    
    const filteredClothes = clothes.filter(cloth =>
        cloth.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div>
            <Header />
            
            <h2 className='cart-main-head' >Search</h2>
            <input
                type="text"
                placeholder="What are you looking for?"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                
                className='search-input'
            />
            <br></br><br></br><br></br><br></br>

            
            <div>
                {filteredClothes.length > 0 ? (
                    filteredClothes.map((item) => (
                        <div key={item.id} className='cart-container-div' onClick={()=>{navigateto(`/product/${item.id}`);Setsearchdiv(false)}} >
                            <img src={item.img} className='cart-container-img'  ></img>
                            <h5 className='cart-container-title' >{item.name}</h5>
                            <h5 className='cart-container-price'>₹ {item.price} INR</h5>
                            
                            
                            
    
                        </div>
                    ))
                ) : (
                    <p className='search-text' >No results found.</p>
                )}
            </div>
            <br></br><br></br><br></br><br></br>
            <Footer />
        </div>
    );
};

export default SearchComponent;
