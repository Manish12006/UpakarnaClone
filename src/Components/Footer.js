import React from 'react'
import { useNavigate } from 'react-router-dom'

const Footer = () => {
      const navigateto = useNavigate();
  return (
    <div className='footer' >
            <img src={require('./frontend/images/UPAKARNAHOME.gif')} alt='TRENDING' className='ft-upakarna-gif' ></img>
            <h3 className='ft-about-txt' >ABOUT US</h3>
            <p className='ft-about-txt-para'>A jewellery brand blending tradition with<br></br>
               innovation.Committed to sustainability <br></br>and affordability, we aim
                to make luxury<br></br> accessible to all. Founded in 2019,<br></br> 
                Upakarna has grown a loyal clientele and<br></br> remains dedicated
                 to its values.<a href="https://upakarna.com/pages/about-us" target="_blank" ><u>Learn<br></br>More</u></a> </p>
            <h3 className='ft-links-txt' >USEFUL LINKS</h3>
                <h3 className='ftlinks-order-txt' onClick={()=>window.open("https://upakarna.com/pages/upakarna-shipping-tracking","__blank")} >My Order Status</h3>
                <h3 className='ftlinks-ship-txt' onClick={()=>window.open("https://upakarna.shiprocket.co/","__blank")} >Shipping Policy</h3>
                <h3 className='ftlinks-return-txt' onClick={()=>window.open("https://upakarna.com/policies/refund-policy","__blank")} >Returns and Exchanges</h3>
                <h3 className='ftlinks-terms-txt' onClick={()=>window.open("https://upakarna.com/policies/terms-of-service","__blank")} >Terms of Service</h3>
                <h3 className='ftlinks-privacy-txt' onClick={()=>window.open("https://upakarna.com/policies/privacy-policy","__blank")} >Privacy Policy</h3>
                <h3 className='ftlinks-contact-txt' onClick={()=>window.open("https://upakarna.com/policies/contact-information","__blank")} >Contact Us</h3>
                <h3 className='ftlinks-faq-txt' onClick={()=>window.open("https://upakarna.com/pages/customer-faqs","__blank")} >FAQ's</h3>

            <h3 className='ft-member-txt' >BECOME A MEMBER</h3>
                <p className='ft-member-txt-para' >Join us for free and discover exclusive access <br></br> to our biggest drops, discounts, and more</p>
                <input type='email' className='ft-member-email'placeholder='Your E-mail'></input>

            <h3 className='ft-follow-txt' >FOLLOW US</h3>

            <div className='ft-follow-fb-div' onClick={()=>window.open("https://www.facebook.com/upakarna","__blank")} >
                  <img src={require('./frontend/images/facebook-logo.png')} alt='FOLLOW' className='ft-facebook-logo' ></img>
            </div>

            <div className='ft-follow-th-div' onClick={()=>window.open("https://www.threads.net/@upakarna","__blank")} >
                  <img src={require('./frontend/images/threads-logo.png')} alt='FOLLOW' className='ft-threads-logo' ></img>

            </div>
            <div className='ft-follow-insta-div' onClick={()=>window.open("https://www.instagram.com/upakarna","__blank")} >
                  <img src={require('./frontend/images/insta-logo.png')} alt='FOLLOW' className='ft-insta-logo' ></img>

            </div>
            <div className='ft-follow-pinterest-div' onClick={()=>window.open("https://in.pinterest.com/upakarna/?invite_code=163504cfc97940dcb673093350a1ed88&sender=931189797861638234","__blank")} >
                  <img src={require('./frontend/images/pinterest-logo.png')} alt='FOLLOW' className='ft-pinterest-logo' ></img>

            </div>
            <div className='ft-follow-yt-div' onClick={()=>window.open("https://www.youtube.com/@upakarna","__blank")} >
                  <img src={require('./frontend/images/yt-logo.png')} alt='FOLLOW' className='ft-yt-logo' ></img>

            </div>
                

          
        </div>
  )
}

export default Footer