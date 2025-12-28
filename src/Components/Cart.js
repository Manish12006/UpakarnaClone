import React, { useContext, useEffect } from 'react';
import { CartContext } from '../Features/ContextProvider';
import Header from './Header';
import Footer from './Footer';
import './Cart.css'
import { useNavigate } from 'react-router-dom';

const Cart = () => {
    const { cart, dispatch } = useContext(CartContext);
    const navigateto = useNavigate();

    useEffect(() => {
        console.log("Updated Cart:", cart);
    }, [cart]);

    const totalCost = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const handlesearchnav = ()=>{
        navigateto("/cart")
    }
    return (
        <div>
            <Header />
            <div className='cart-main-' >
            <h2 className='cart-main-head' >Cart</h2>
            <h2 className='cart-side-head' >You are eligible for free shipping!</h2>
            </div>
            
            <div className='cart-line-head' ></div>
            <br></br><br></br><br></br><br></br>
            <div className='cart-container-head'>
                <h5 className='cart-head-product' >Product</h5>
                <h5 className='cart-head-product' >Quantity</h5>
                <h5 className='cart-head-product' >TOTAL</h5>
            </div>
            
            <div className='cart-container'  >
            {cart.length === 0 ? (
                <p className='cart-empty'  >Oops, your cart is empty</p>
            ) : (
                cart.map((item) => (
                    <div key={item.id} className='cart-container-div'  >
                        <img src={item.img} className='cart-container-img'   ></img>
                        <h5 className='cart-container-title' >{item.name}</h5>
                        <h5 className='cart-container-price'>₹ {item.price} INR</h5>
                        <div className='cart-container-qty-div' >
                        <button onClick={() => dispatch({ type: 'Decrease', id: item.id })} className='cart-container-qty-minus' >-</button>
                        <h5 className='cart-container-qty-num' >{item.quantity}</h5>
                        <button onClick={() => dispatch({ type: 'Increase', id: item.id })} className='cart-container-qty-plus'>+</button>
                        </div>
                        <button onClick={() => dispatch({ type: 'Remove', id: item.id })} className='cart-container-remove' >
                            Remove
                        </button>
                        
                        
                        <h5 className='cart-container-div-price' >₹ {item.price*item.quantity}.00 INR</h5>

                    </div>
                ))
            )}

<br></br><br></br><br></br><br></br><br></br><br></br>
<br></br><br></br><br></br><br></br><br></br><br>
</br><br></br><br></br><br></br>

            </div>
            
            <div className='cart-container-calc-div' > 
                <div className='cart-container-calc-cost' >
                    <h5>Total</h5>
                    <h5>₹ {totalCost} INR</h5>
                </div>

                
                <h5 className='cart-container-calc-shipping' >Shipping & taxes calculated at checkout</h5>
                <h5 className='cart-container-calc-order' >Add order note</h5>
                <textarea className='cart-container-calc-input' placeholder='How can we help you?' ></textarea>
                <button className='cart-container-calc-checkout' onClick={()=>navigateto("/payment")} >CHECKOUT</button>
            </div>
            
            <Footer />
        </div>
    );
};

export default Cart;
