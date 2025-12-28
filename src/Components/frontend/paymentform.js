import React, { useContext, useState } from 'react';
import './paymentform.css';
import Header from '../Header';
import { useEffect } from 'react';
import { CartContext } from '../../Features/ContextProvider';
import { useNavigate } from 'react-router-dom';

const PaymentGateway = () => {
    const [showMoreIcons, setShowMoreIcons] = useState(false);
    const [selectedOption, setSelectedOption] = useState('same');
    const { cart, dispatch } = useContext(CartContext)
    const [totalCost, setTotalCost] = useState(0);
    const navigateto = useNavigate();
    const [discountcode, Setdiscountcode] = useState('');
    const [isDiscountApplied, setIsDiscountApplied] = useState(false);
    const handlepaynow = ()=>{
        alert("PAYMENT SUCCESSFULL")
        navigateto("/")
    }


    useEffect(() => {
        const newTotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
        setTotalCost(newTotal);
    }, [cart]);

    console.log(discountcode)
    const handlediscount = () => {
        if (isDiscountApplied) {
            alert("Discount has already been applied!");
            return;
        }

        if (discountcode === "COUPON50") {
            setTotalCost(prevTotal => prevTotal * 0.5);
            setIsDiscountApplied(true);
            alert("COUPON SUCCESSFULLY APPLIED!");
        } else {
            alert("Invalid Code");
        }
    };


    return (
        <div>
            <Header />

            <div className='payment-main-div' >
                <div className='product-white-div' >
                    <div className='payment-white-scroll-div' >
                        {cart.length === 0 ? (
                            <p className='cart-empty'  >Nothing's Here!</p>
                        ) : (
                            cart.map((item) => (
                                <div key={item.id} className='cart-container-div'  >
                                    <img src={item.img} className='cart-container-img'   ></img>
                                    <h5 className='cart-container-title' >{item.name}</h5>
                                    <h5 className='cart-container-div-price' >₹ {item.price * item.quantity}.00 INR</h5>
                                </div>
                            ))
                        )}

                    </div>
                    <div className='payment-white-extras' >
                        <div style={{ display: "flex", gap: "20px" }} >
                            <input type='text' className='payment-white-dc' placeholder='Discount Code' value={discountcode} onChange={(e) => Setdiscountcode(e.target.value)}  ></input>
                            <button className='payment-white-apply' onClick={handlediscount} >Apply</button>
                        </div>
                        <div className='payment-white-shipping' >
                            <h5>Shipping</h5>
                            <h5>FREE</h5>
                        </div>
                        <div className='payment-white-total' >
                            <h5>Total</h5>
                            <h5 >₹{totalCost}.00</h5>
                        </div>
                    </div>
                </div>
                <div className='PaymentGateway-container'>
                    <div className='form-section'>
                        <h2>Contact</h2>
                        <input type='text' placeholder='Email or mobile phone number' />
                        <div className='checkbox-container'>
                            <input type='checkbox' id='offers' />
                            <label htmlFor='offers'>Email me with news and offers</label>
                        </div>
                    </div>
                    <div className='form-section'>
                        <h2 className='delivery-headpoint'>Delivery</h2>
                        <label>Country/Region</label>
                        <div className='custom-select'>
                            <select>
                                <option>India</option>
                                <option>United States</option>
                                <option>Australia</option>
                                <option>United Arab Emirates</option>
                                <option>Canada</option>
                                <option>France</option>
                                <option>Germany</option>
                                <option>Hong Kong SAR</option>
                                <option>Indonesia</option>
                                <option>Kenya</option>
                                <option>Malaysia</option>
                                <option>Mauritius</option>
                            </select>
                        </div>
                    </div>
                    <div className='address-form-container'>
                        <div className='row'>
                            <input type='text' placeholder='First name (optional)' />
                            <input type='text' placeholder='Last name' />
                        </div>
                        <div className='row'>
                            <input type='text' placeholder='Address' />
                        </div>
                        <div className='row'>
                            <input type='text' placeholder='Apartment, suite, etc. (optional)' />
                        </div>
                        <div className="row">
                            <input type="text" placeholder="City" />
                            <input type="text" placeholder="Postal code (optional)" />
                        </div>
                        <div className='row'>
                            <input type="text" placeholder="Phone" />
                        </div>
                        <label className="checkbox-container">
                            <input type="checkbox" />
                            Save this information for next time
                        </label>
                    </div>
                    <div className='shipping-container'>
                        <h3 className='shipping-title'>Shipping method</h3>
                        <div className='shipping-box'>
                            <div className='shipping-option'>
                                <div className='shipping-text'>
                                    <p className="shipping-main">International Shipping</p>
                                    <p className="shipping-sub">Currency Conversion rate as per card provider</p>
                                </div>
                                <p className="shipping-price">₹3,000.00</p>
                            </div>
                        </div>
                    </div>
                    <div className='payment-container'>
                        <h3 className='payment-title'>Payment</h3>
                        <p className='payment-subtitle'>All transactions are secure and encrypted.</p>
                        <div className='payment-box'>
                            <div className='payment-option'>
                                <p className='payment-method'>Razorpay Secure (UPI, Cards, Wallets, NetBanking)</p>
                                <div className='payment-icons'>
                                    <img src={require('./images/upicard.png')} alt="UPI" />
                                    <img src={require('./images/visacard.png')} alt="VISA" />
                                    <img src={require('./images/mastercard.png')} alt="MASTER" />
                                    <img src={require('./images/rupaycard.png')} alt="RUPAY" />
                                    <div
                                        className='more-icons'
                                        onMouseEnter={() => setShowMoreIcons(true)}
                                        onMouseLeave={() => setShowMoreIcons(false)}
                                    >
                                        <img src={require('./images/plus16.png')} alt='+16' className='plus-icons' />
                                        {showMoreIcons && (
                                            <div className='dropdown-icons'>
                                                <img src={require('./images/amex.png')} alt="AMEX" />
                                                <img src={require('./images/paytm.png')} alt="Paytm" />
                                                <img src={require('./images/amazon.png')} alt="Amazon" />
                                                <img src={require('./images/grab.png')} alt="Grab" />
                                                <img src={require('./images/boost.png')} alt="Boost" />
                                                <img src={require('./images/fpx.png')} alt="FPX" />
                                                <img src={require('./images/hsbc.png')} alt="HSBC" />
                                                <img src={require('./images/airtel.png')} alt="Airtel" />
                                                <img src={require('./images/paypalcard.png')} alt="Paypal" />
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                            <div className='payment-info'>
                                <img src={require('./images/paymentIllustration.png')} alt='Payment Illustration' className='payment-image' />
                                <p className='payment-text' >
                                    After clicking <strong>“Pay now”</strong>, you will be redirected to<br />
                                    Razorpay Secure (UPI, Cards, Wallets, NetBanking) to<br />
                                    complete your purchase securely.
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className='billing-container'>
                        <h3 className='billing-title'>Billing address</h3>
                        <div className='billing-options'>
                            <label className={`billing-option ${selectedOption === 'same' ? 'selected' : ''}`}
                                onClick={() => setSelectedOption('same')}>
                                <span className='custom-radio'>
                                    {selectedOption === 'same' && <span className="inner-dot"></span>}
                                </span>
                                Same as shipping address
                            </label>

                            <label className={`billing-option ${selectedOption === 'different' ? 'selected' : ''}`}
                                onClick={() => setSelectedOption('different')}>
                                <span className='custom-radio'>
                                    {selectedOption === 'different' && <span className="inner-dot"></span>}
                                </span>
                                Use a different billing address
                            </label>
                        </div>
                        {selectedOption === 'different' && (
                            <div className='billing-form'>
                                <label>Country/Region</label>
                                <div className='custom-select'>
                                    <select>
                                        <option>India</option>
                                        <option>United States</option>
                                        <option>Australia</option>
                                        <option>United Arab Emirates</option>
                                        <option>Canada</option>
                                        <option>France</option>
                                        <option>Germany</option>
                                        <option>Hong Kong SAR</option>
                                        <option>Indonesia</option>
                                        <option>Kenya</option>
                                        <option>Malaysia</option>
                                        <option>Mauritius</option>
                                    </select>
                                </div>
                                <div className='row'>
                                    <input type='text' placeholder='First name (optional)' />
                                    <input type='text' placeholder='Last name' />
                                </div>
                                <div className='row'>
                                    <input type='text' placeholder='Address' />
                                </div>
                                <div className='row'>
                                    <input type='text' placeholder='Apartment, suite, etc. (optional)' />
                                </div>
                                <div className="row">
                                    <input type="text" placeholder="City" />
                                    <input type="text" placeholder="Postal code (optional)" />
                                </div>
                                <div className='row'>
                                    <input type="text" placeholder="Phone (optional)" />
                                </div>
                            </div>
                        )}
                    </div>
                    <button className='pay-now-button' onClick={handlepaynow} >Pay now</button>
                    <hr className='horizontal-line' />
                    <div className='footer-link'>
                        <a href="Refund policy">Refund policy</a>
                        <a href="Shipping policy">Shipping policy</a>
                        <a href="Privacy policy">Privacy policy</a>
                        <a href="Terms of service">Terms of service</a>
                        <a href="Cancellation policy">Cancellation policy</a>
                        <a href="Contact information">Contact information</a>
                    </div>

                </div>

            </div>

        </div>
    )
}
export default PaymentGateway;