import React, { useContext } from "react";
import { useParams } from "react-router-dom";
import products from "../data/products";
import Header from "../Components/Header"
import Footer from "../Components/Footer"
import './frontend/productpage.css'
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useState } from "react";
import { CartContext } from "../Features/ContextProvider";
import Cart from "./Cart";
import { type } from "@testing-library/user-event/dist/type";

const ProductPage = () => {
    const { id } = useParams();
    const product = products.find(p => p.id === id);
    const images = [product.img, product.imghvr]
    const [selectedOption, setSelectedOption] = useState("single");
    const { dispatch } = useContext(CartContext)

    const handleAddToCart = () => {
        dispatch({ type: "Add", product: product })
    }

    const settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        draggable: true,
        arrows: true
    };

    if (!product) return <h2>Product not found!</h2>

    return (
        <div className="product-main-div" >
            <Header />
            <br></br><br></br><br></br><br></br><br></br>
            <div className="product-img-slider-main" >
                <Slider {...settings}>
                    {images.map((image, index) => (
                        <div key={index}>
                            <img src={image} className="slider-image" />
                        </div>
                    ))}
                </Slider>

            </div>

            <div className="product-desc-div" >
                <h5 className="product-desc-title" >{product.name}</h5>
                <h5 className="product-desc-price" >Rs. {product.price}.00 INR</h5>
                <hr className="product-desc-hr1" ></hr>
                <div className="product-desc-radiomain" >
                    <div className="product-attributes" >
                        <div className='fs-freeshipping-div'>
                            <img src={require('./frontend/images/FS-1.png')} alt='fs-freeshipping' className='fs-freeshipping-img' ></img>
                            <h3 className='fs-freeshipping-txt' >FREE SHIPPING ON <br></br>PREPAID ORDERS</h3>
                        </div>

                        <div className='fs-cod-div'>
                            <img src={require('./frontend/images/FS-2.png')} alt='fs-freeshipping' className='fs-cod-img' ></img>
                            <h3 className='fs-cod-txt' >COD AVAILABLE</h3>
                        </div>

                        <div className='fs-qty-div'>
                            <img src={require('./frontend/images/FS-3.png')} alt='fs-freeshipping' className='fs-qty-img' ></img>
                            <h3 className='fs-qty-txt' >PREMIUM QUALITY</h3>
                        </div>

                        <div className='fs-support-div'>
                            <img src={require('./frontend/images/FS-4.png')} alt='fs-freeshipping' className='fs-support-img' ></img>
                            <h3 className='fs-support-txt' >LIVE CUSTOMER<br></br>SUPPORT</h3>
                        </div>
                    </div>



                    <button className="product-desc-ATC" onClick={handleAddToCart} >ADD TO CART</button>
                    <div className="product-detail-div"  >
                        <h5 className="product-detail-desc" >DESCRIPTION</h5>
                        <div className="product-detail-desc-line" ></div>
                        <b><h5 className="product-detail-question" >What makes this bangle special?</h5></b>
                        <p className="product-detail-answer" >Check out our best-selling Classic Evil Eye Bangle, now with a personalized initial! This new addition to our collection is perfect whether you're treating yourself or looking for a great gift for someone special. This stylish bangle is perfect for everyday wear and is a mix of timeless design and personalized charm. Grab yours today!</p>
                        <b><h5 className="product-detail-question" >What's the size of these bangles</h5></b>
                        <p className="product-detail-answer" >These are openable with a magnetic lock, apt for 2.2-2.6 hands, Diamete-6cm</p>
                        
                    </div>
                    


                </div>

            </div>



            <Footer />
        </div>
    );
};

export default ProductPage;
