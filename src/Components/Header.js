import React, { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../Features/ContextProvider';
import clothes from "../data/products"

const Header = () => {
  const [searchdiv, Setsearchdiv] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { cart } = useContext(CartContext);
  const HandleSearchbox = () => {
    Setsearchdiv(true);
  }
  const navigateto = useNavigate();
  const navigate = useNavigate();

  const HandleSearchboxblur = () => {
    Setsearchdiv(false);
  }
  const filteredClothes = clothes.filter(cloth =>
    cloth.name.toLowerCase().includes(searchQuery.toLowerCase())
  );
  

  return (
    <div>
      <div className='navbar' >
        <hr className='hrlinenavbar' ></hr>

        <h3 className='nav-trending-txt' >Trending</h3>
        <img src={require('./frontend/images/TRENDING.png')} alt='TRENDING' className='nav-trending-img' ></img>
        <h3 className='nav-gifts-txt' >Gifts</h3>
        <img src={require('./frontend/images/GIFTS.png')} alt='TRENDING' className='nav-gifts-img' ></img>

        <img src={require('./frontend/images/UPAKARNAHOME.gif')} alt='TRENDING' className='nav-gif-img' onClick={() => navigateto('/')} ></img>

        <div className='nav-bestseller-container' >
          <h3 className='nav-bestseller-txt' >BEST SELLER</h3>
          <div className='nav-bestseller-menu' >
            <div>
              <h3 className='nav-bs-shopall-txt' >SHOP ALL</h3>
              <h3 className='nav-bs-bangles-txt' onClick={() => navigate("/collections/bangles")}  >Bangles</h3>
              <h3 className='nav-bs-earrings-txt' >Earrings</h3>
              <h3 className='nav-bs-watchacc-txt' >Watch Accesories</h3>
              <h3 className='nav-bs-shopall-txt2' >SHOP ALL</h3>
              <h3 className='nav-bs-rings-txt' >Rings</h3>
              <h3 className='nav-bs-bracelets-txt' >Bracelets</h3>
              <h3 className='nav-bs-necklaces-txt' >Necklaces</h3>
              <img src={require('./frontend/images/classic_evileye_bangle.jpg')} onClick={()=>navigateto("/product/1")} alt='CLASSICBANGLE' className='nav-bs-bangle-img' ></img>
              <h3 className='nav-bs-CEEB-txt'  >Classic Evil Eye Bangle</h3>
              <img src={require('./frontend/images/black_roman_bangle.jpg')} alt='CLASSICBANGLE' onClick={()=>navigateto("/product/5")} className='nav-bs-hoops-img' ></img>
              <h3 className='nav-bs-BBCH-txt' >Black Roman Bangle</h3>
              <img src={require('./frontend/images/studded_buckle_link_bangle.jpg')} alt='CLASSICBANGLE' onClick={()=>navigateto("/product/8")} className='nav-bs-ESEE-img' ></img>
              <h3 className='nav-bs-ESEE-txt' >Studded Buckle Link Bangle</h3>
            </div>

          </div>
        </div>



        <h3 className='nav-earrings-txt' >EARRINGS</h3>
        <h3 className='nav-rings-txt' >RINGS</h3>
        <h3 className='nav-bangles-txt' onClick={() => navigateto("/collections/bangles")} >BANGLES</h3>
        <h3 className='nav-necklaces-txt' >NECKLACES</h3>
        <h3 className='nav-watchaccesories-txt' >WATCH ACCESORIES</h3>
        <h3 className='nav-bracelet-txt' >BRACELET</h3>
        <h3 className='nav-clearancesale-txt' onClick={()=>navigateto("/chatbot")} >UPAKARNA AI</h3>



        <input className='nav-search-input' onFocus={HandleSearchbox} id='nav-search-id' placeholder='What are you looking for?'></input>
        {searchdiv && (<div>
          <div className='searchdivnew' >
            <img src={require('./frontend/images/SEARCH.png')} alt='TRENDING' className='nav-searchmodal-img' ></img>
            <input className='nav-search-input-modal1' placeholder='What are you looking for?' value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)} ></input>
            <img src={require('./frontend/images/xmark.png')} alt='TRENDING' className='nav-xmark-img' onClick={HandleSearchboxblur} ></img>

            <div className='header-search-main' >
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

          </div>
        </div>)}



        <img src={require('./frontend/images/SEARCH.png')} alt='TRENDING' className='nav-search-img' onClick={()=>navigate("/searchproduct")} ></img>
        <h5 className='nav-item-count'  >{cart.length}</h5>
        <img src={require('./frontend/images/CART.png')} alt='NAVBAR' className='nav-cart-img' onClick={() => navigateto('/cart')} ></img>


      </div>

    </div>
  )
}

export default Header