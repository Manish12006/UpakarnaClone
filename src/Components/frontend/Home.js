import React, {useState, useRef, useEffect, useContext} from 'react'
import { useNavigate } from 'react-router-dom';
import './Home.css';
import Video1 from "./Videos/Video1.mp4"
import Video2 from "./Videos/Video2.mp4"
import Video3 from "./Videos/Video3.mp4"
import Video4 from "./Videos/Video4.mp4"
import Videoad from "./Videos/admain.mp4"
import divineimg from "./images/divinehoopsimg.jpg"
import divineimghover from "./images/divinehoopshvr.jpg"
import bigboldcloudhoops from "./images/big_bold_cloud_hoops.jpg"
import bigboldcloudhoopshvr from "./images/big_bold_cloud_hoops_hvr.jpg"
import zenithhoops from "./images/zenith_hoops_earrings.jpg"
import zenithhoopshvr from "./images/zenith_hoops_earrings_hvr.jpg"
import rounddivine from "./images/round_divine_hoops.jpg"
import rounddivinehvr from "./images/round_divine_hoops_hvr.jpg"
import { CartContext } from '../../Features/ContextProvider';
//CATEGORY 2
//1
import classicevileye from "./images/classic_evileye_bangle.jpg"
import classicevileyehvr from "./images/classic_evileye_bangle_hvr.jpg"
//2
import classicstackable from "./images/classic_stackable_bangle.jpg"
import classicstackablehvr from "./images/classic_stackable_bangle_hvr.jpg"
//3
import studdedbangle from "./images/studded_bangle.jpg"
import studdedbanglehvr from "./images/studded_bangle_hvr.jpg"
//4
import classicflower from "./images/classic_flower_bangle.jpg"
import classicflowerhvr from "./images/classic_flower_bangle_hvr.jpg"

//CATEGORY 3
//1
import threediamond from "./images/three_diamond.jpg"
import threediamondhvr from "./images/three_diamond_hvr.jpg"
//2
import evileyemangal from "./images/evil_eye_mangalsutra.jpg"
import evileyemangalhvr from "./images/evil_eye_mangalsutra_hvr.jpg"
//3
import ekonkar from "./images/ek_onkar.jpg"
import ekonkarhvr from "./images/ek_onkar_hvr.jpg"
//4
import rounddiamond from "./images/round_diamond.jpg"
import rounddiamondhvr from "./images/round_diamond_hvr.jpg"

//CATEGORY 3
//1
import roundevileye from "./images/round_evil_eye.jpg"
import roundevileyehvr from "./images/round_evil_eye_hvr.jpg"
//2
import personalisedevileye from "./images/personalized_evil_eye.jpg"
import personalisedevileyehvr from "./images/personalized_evil_eye_hvr.jpg"
//3
import eyeshapedevileye from "./images/eye_shaped_evil_eye.jpg"
import eyeshapedevileyehvr from "./images/eye_shaped_evil_eye_hvr.jpg"
import Header from '../Header';
import { type } from '@testing-library/user-event/dist/type';
import products from "../../data/products"





export const Home = () => {
  const [whatsappmodal, Setwhatsappmodal] = useState(false);
  const navigateto = useNavigate();
  const [Isvisible, Setisvisible] = useState(false);
  const divRef = useRef(null);
  const [viewcategory1, setviewcategory1] = useState(false);
  const [viewcategory2, setviewcategory2] = useState(false);
  const [viewcategory3, setviewcategory3] = useState(false);
  const [viewcategory4, setviewcategory4] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isHovered1, setIsHovered1] = useState(false);
  const [isHovered2, setIsHovered2] = useState(false);
  const [isHovered3, setIsHovered3] = useState(false);
  const {dispatch} = useContext(CartContext)
  const productToAdd = products.find(p => p.id === 1);

  
  

  
  const [activeModal, setActiveModal] = useState('CCmodal');

  useEffect(()=>{
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          Setisvisible(true); 
        }
      },
      { threshold: 0.1 } 
    );
    if (divRef.current) {
      observer.observe(divRef.current);
    }
    return () => {
      if (divRef.current) {
        observer.unobserve(divRef.current);
      }
    };
  },[])


  
  

  

  const Handlewhatsappmodal = () => {
    Setwhatsappmodal(!whatsappmodal);
  }

  const handleModal = (modalName) => {
    setActiveModal(modalName);
  };

  const Handleview = (modalnumber) => {
    

    if(modalnumber === 1)
    {
      setviewcategory1(true);
      setviewcategory2(false);
      setviewcategory3(false);
      setviewcategory4(false);
    }
    else if(modalnumber === 2)
    {
      setviewcategory1(false);
      setviewcategory2(true);
      setviewcategory3(false);
      setviewcategory4(false);
    }
    else if(modalnumber === 3)
      {
        setviewcategory1(false);
        setviewcategory2(false);
        setviewcategory3(true);
        setviewcategory4(false);
      }
      else if(modalnumber === 4)
        {
          setviewcategory1(false);
          setviewcategory2(false);
          setviewcategory3(false);
          setviewcategory4(true);
        }
    
  }

  

  
  return (
    <div>
      <Header />
      
        <a href='https://api.whatsapp.com/send/?phone=919372336579&text&type=phone_number&app_absent=0'  >
              <img src={require('./images/Whatsapp_logo.png')} alt='whatsapp_logo' className='whatsapplogo'>
        </img>
        </a>
        
        
        <img src={require('./images/Whatsapp_logo_2.png')} alt='whatsapp_logo_2' onClick={Handlewhatsappmodal} className='whatsapplogo2'></img>
        
        {whatsappmodal &&(
          <div className='whatsappmodalmodal' >
            <p className='textchat' >Chat with us</p> 
            
            <img src={require('./images/xmark.png')} alt='xmarkmodal' onClick={Handlewhatsappmodal} className='xmarkmodal'></img>

            <div className='whitecolorinmodal' >
            <p className='textzoko' >Chat powered by <a href='https://www.zoko.io/' style={{ textDecoration: 'none', color:'blue' }} >www.zoko.io</a></p> 
            </div>
            <div className='whitehalfmodal' >
              <p className='texthelp' >How can we help you today?</p>


              <a href='https://api.whatsapp.com/send/?phone=919372336579&text&type=phone_number&app_absent=0' >
              <div className='whatsappbox' >
              <img src={require('./images/Whatsapp_logo_2.png')} alt='whatsapp_logo_2' className='whatsapplogoinmodal'></img>
              <p className='whatsapptextinmodal' >Let's talk on Whatsapp</p>
              <img src={require('./images/chevron-right.png')} alt='chevronright' onClick={Handlewhatsappmodal} className='chevronrightmodal'></img>

              </div>

              </a>
              

            </div>

            



          </div>
        )}

{activeModal === '' && (
  <div className='CCmodaldiv' style={{ zIndex: activeModal === 'CCmodal' ? 1000 : 1 }}>
    <img src={require('./images/classiccollectionimg.jpg')} alt='classiccollectionimg' className='classiccollectionimg'></img>
  </div>
)}

{activeModal === 'CCmodal' && (
  <div className='CCmodaldiv' style={{ zIndex: activeModal === 'CCmodal' ? 1000 : 1 }}>
    <img src={require('./images/classiccollectionimg.jpg')} alt='classiccollectionimg' className='classiccollectionimg'></img>
  </div>
)}

{activeModal === 'MCmodal' && (
  <div className='CCmodaldiv' style={{ zIndex: activeModal === 'MCmodal' ? 1000 : 1 }}>
    <img src={require('./images/MCcollection.jpg')} alt='classiccollectionimg' className='classiccollectionimg'></img>
  </div>
)}

{activeModal === 'UCmodal' && (
  <div className='CCmodaldiv' style={{ zIndex: activeModal === 'UCmodal' ? 1000 : 1 }}>
    <img src={require('./images/UCcollection.png')} alt='classiccollectionimg' className='classiccollectionimg'></img>
  </div>
)}

{activeModal === 'EECmodal' && (
  <div className='CCmodaldiv' style={{ zIndex: activeModal === 'EECmodal' ? 1000 : 1 }}>
    <img src={require('./images/EECcollection.jpg')} alt='classiccollectionimg' className='classiccollectionimg'></img>
  </div>
)}




        
        

<div className='slidermain'>
  <button className='categorybutton1' onClick={() => handleModal('CCmodal')}> </button>
  <button className='categorybutton2' onClick={() => handleModal('MCmodal')}> </button>
  <button className='categorybutton3' onClick={() => handleModal('UCmodal')}> </button>
  <button className='categorybutton4' onClick={() => handleModal('EECmodal')}> </button>
</div>



        <div  className='categoriesmain'>
          <img src={require('./images/banglecircle.png')} alt='banglescircleimg' className='banglescircleimg' onClick={() => navigateto('/collections/bangles')}  ></img>
          <p className='banglescircletxt' >BANGLES</p>
          <img src={require('./images/earringscircle.png')} alt='earringscircleimg' className='earringscircleimg'></img>
          <p className='earringscircletxt' >EARRINGS</p>
          <img src={require('./images/ringscircle.png')} alt='ringscircleimg' className='ringscircleimg'></img>
          <p className='ringscircletxt' >RINGS</p>
          <img src={require('./images/watchaccesoriescircle.png')} alt='watchaccesoriescircleimg' className='watchaccesoriescircleimg'></img>
          <p className='watchaccesoriescircletxt' >WATCH <br></br>ACCESORIES</p>
          <img src={require('./images/necklacescircle.png')} alt='necklacescircleimg' className='necklacescircleimg'></img>
          <p className='necklacecircletxt' >NECKLACES</p>
          <img src={require('./images/braceletscircle.png')} alt='braceletscircleimg' className='braceletscircleimg'></img>
          <p className='braceletscircletxt' >BRACELETS</p>
        </div>


        <div className='viewallcategory' >
          <div className='vac-buttons-div' >
                <button className='vac-hoops-but' onClick={() =>Handleview(1)} >HOOPS</button>
                <button className='vac-bangles-but' onClick={() => Handleview(2)} >BANGLES</button>
                <button className='vac-mangalsutra-but' onClick={() => Handleview(3)} >MANGALSUTRA</button>
                <button className='vac-eye-but' onClick={() => Handleview(4)} >EVIL EYE</button>
                

          </div>
          {viewcategory2 &&(
            <div className='viewcategory2' >
              <button className='vac-viewall-btn' onClick={()=>navigateto("/collections/bangles")} >VIEW ALL</button>
              <div className='vac-divine-chld' onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)} >
                <img className='vac-divine-img' src={isHovered?classicevileyehvr : classicevileye} alt='VIEWCATEGORY' onClick={()=>{navigateto("/product/1")}} ></img>
                <img className='vac-divine-lwlogo' src={require('./images/light_weight_logo.png')} alt='VIEWCATEGORYLOGO1' title='light weight' ></img>
                <img className='vac-divine-wplogo' src={require('./images/water_proof_logo.png')} alt='VIEWCATEGORYLOGO1' title='water proof'></img>
                <img className='vac-divine-mslogo' src={require('./images/most_searched_logo.png')} alt='VIEWCATEGORYLOGO1' title='most searched'></img>
                <img className='vac-divine-bslogo' src={require('./images/best_seller_logo.png')} alt='VIEWCATEGORYLOGO1' title='best seller'></img>
                <img className='vac-divine-slogo' src={require('./images/sale_logo.png')} alt='VIEWCATEGORYLOGO1' title='sale'></img>
                <h3 className='vac-classic-name' >Classic Evileye Bangle</h3>
                <h3 className='vac-divine-price' >₹ 1,000.00 INR</h3>
                



  
  
              </div>

              <div className='vac-cloud-chld' onMouseEnter={() => setIsHovered1(true)} onMouseLeave={() => setIsHovered1(false)} onClick={()=>{navigateto("/product/3")}} >
                <img className='vac-cloud-img' src={isHovered1?classicstackablehvr : classicstackable} alt='VIEWCATEGORY' ></img>
                
                <img className='vac-cloud-lwlogo' src={require('./images/trending_logo.png')} alt='VIEWCATEGORYLOGO1' title='light weight' ></img>
                <img className='vac-cloud-wplogo' src={require('./images/light_weight_logo.png')} alt='VIEWCATEGORYLOGO1' title='water proof'></img>
                <img className='vac-cloud-mslogo' src={require('./images/most_searched_logo.png')} alt='VIEWCATEGORYLOGO1' title='most searched'></img>
                <img className='vac-cloud-bslogo' src={require('./images/best_seller_logo.png')} alt='VIEWCATEGORYLOGO1' title='best seller'></img>
                <img className='vac-cloud-slogo' src={require('./images/celebrity_fav_logo.png')} alt='VIEWCATEGORYLOGO1' title='sale'></img>
                <h3 className='vac-stackable-name' >Classic Stackable Bangle</h3>
                <h3 className='vac-cloud-price' >₹ 1,000.00 INR</h3>
  

              </div>
              <div className='vac-zenith-chld' onMouseEnter={() => setIsHovered2(true)} onMouseLeave={() => setIsHovered2(false)} onClick={()=>{navigateto("/product/2")}} >
                <img className='vac-zenith-img' src={isHovered2?studdedbanglehvr : studdedbangle} alt='VIEWCATEGORY' ></img>
                <img className='vac-zenith-lwlogo' src={require('./images/trending_logo.png')} alt='VIEWCATEGORYLOGO1' title='light weight' ></img>
                <img className='vac-zenith-wplogo' src={require('./images/light_weight_logo.png')} alt='VIEWCATEGORYLOGO1' title='water proof'></img>
                <img className='vac-zenith-mslogo' src={require('./images/water_proof_logo.png')} alt='VIEWCATEGORYLOGO1' title='most searched'></img>
                <img className='vac-zenith-bslogo' src={require('./images/most_searched_logo.png')} alt='VIEWCATEGORYLOGO1' title='best seller'></img>
                <h3 className='vac-stabbed-name' >Studded Bangle</h3>
                <h3 className='vac-zenith-price' >₹ 1,000.00 INR</h3>
  

              </div>
              <div className='vac-round-chld' onMouseEnter={() => setIsHovered3(true)} onMouseLeave={() => setIsHovered3(false)} onClick={()=>{navigateto("/product/4")}} >
                <img className='vac-round-img' src={isHovered3?classicflowerhvr : classicflower} alt='VIEWCATEGORY' ></img>
                <img className='vac-round-lwlogo' src={require('./images/trending_logo.png')} alt='VIEWCATEGORYLOGO1' title='light weight' ></img>
                <img className='vac-round-wplogo' src={require('./images/light_weight_logo.png')} alt='VIEWCATEGORYLOGO1' title='water proof'></img>
                <img className='vac-round-mslogo' src={require('./images/most_searched_logo.png')} alt='VIEWCATEGORYLOGO1' title='most searched'></img>
                <img className='vac-round-bslogo' src={require('./images/best_seller_logo.png')} alt='VIEWCATEGORYLOGO1' title='best seller'></img>
                <img className='vac-round-slogo' src={require('./images/celebrity_fav_logo.png')} alt='VIEWCATEGORYLOGO1' title='sale'></img>
                <h3 className='vac-round-name' >Classic Flower Bangle</h3>
                <h3 className='vac-round-price' >₹ 1,000.00 INR</h3>



  
              </div>
            </div>
)}
{viewcategory3 &&(
            <div className='viewcategory3' >
              <button className='vac-viewall-btn' >VIEW ALL</button>
              <div className='vac-divine-chld' onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)} >
                <img className='vac-divine-img' src={isHovered?threediamondhvr : threediamond} alt='VIEWCATEGORY' ></img>
                <img className='vac-divine-lwlogo' src={require('./images/light_weight_logo.png')} alt='VIEWCATEGORYLOGO1' title='light weight' ></img>
                <img className='vac-divine-wplogo' src={require('./images/water_proof_logo.png')} alt='VIEWCATEGORYLOGO1' title='water proof'></img>
                <img className='vac-divine-mslogo' src={require('./images/most_searched_logo.png')} alt='VIEWCATEGORYLOGO1' title='most searched'></img>
                <img className='vac-divine-bslogo' src={require('./images/best_seller_logo.png')} alt='VIEWCATEGORYLOGO1' title='best seller'></img>
                <img className='vac-divine-slogo' src={require('./images/sale_logo.png')} alt='VIEWCATEGORYLOGO1' title='sale'></img>
                <h3 className='vac-diamond-name' >Three Diamond Rectangular Layered Mangalsutra Necklace</h3>
                <h3 className='vac-diamond-price' >₹ 1,500.00 INR</h3>
                



  
  
              </div>

              <div className='vac-cloud-chld' onMouseEnter={() => setIsHovered1(true)} onMouseLeave={() => setIsHovered1(false)}>
                <img className='vac-cloud-img' src={isHovered1?evileyemangalhvr : evileyemangal} alt='VIEWCATEGORY' ></img>
                
                <img className='vac-cloud-lwlogo' src={require('./images/trending_logo.png')} alt='VIEWCATEGORYLOGO1' title='light weight' ></img>
                <img className='vac-cloud-wplogo' src={require('./images/light_weight_logo.png')} alt='VIEWCATEGORYLOGO1' title='water proof'></img>
                <img className='vac-cloud-mslogo' src={require('./images/most_searched_logo.png')} alt='VIEWCATEGORYLOGO1' title='most searched'></img>
                <img className='vac-cloud-bslogo' src={require('./images/best_seller_logo.png')} alt='VIEWCATEGORYLOGO1' title='best seller'></img>
                <img className='vac-cloud-slogo' src={require('./images/celebrity_fav_logo.png')} alt='VIEWCATEGORYLOGO1' title='sale'></img>
                <h3 className='vac-evileye-name' >Evil Eye Mangalsutra Bracelet</h3>
                <h3 className='vac-cloud-price' >₹ 1,000.00 INR</h3>
  

              </div>
              <div className='vac-zenith-chld' onMouseEnter={() => setIsHovered2(true)} onMouseLeave={() => setIsHovered2(false)} >
                <img className='vac-zenith-img' src={isHovered2?ekonkarhvr : ekonkar} alt='VIEWCATEGORY' ></img>
                <img className='vac-zenith-lwlogo' src={require('./images/trending_logo.png')} alt='VIEWCATEGORYLOGO1' title='light weight' ></img>
                <img className='vac-zenith-wplogo' src={require('./images/light_weight_logo.png')} alt='VIEWCATEGORYLOGO1' title='water proof'></img>
                <img className='vac-zenith-mslogo' src={require('./images/water_proof_logo.png')} alt='VIEWCATEGORYLOGO1' title='most searched'></img>
                <img className='vac-zenith-bslogo' src={require('./images/most_searched_logo.png')} alt='VIEWCATEGORYLOGO1' title='best seller'></img>
                <h3 className='vac-onkar-name' >Ek Onkar Mangalsutra Bracelet</h3>
                <h3 className='vac-zenith-price' >₹ 1,000.00 INR</h3>
  

              </div>
              <div className='vac-round-chld' onMouseEnter={() => setIsHovered3(true)} onMouseLeave={() => setIsHovered3(false)} >
                <img className='vac-round-img' src={isHovered3?rounddiamondhvr : rounddiamond} alt='VIEWCATEGORY' ></img>
                <img className='vac-round-lwlogo' src={require('./images/trending_logo.png')} alt='VIEWCATEGORYLOGO1' title='light weight' ></img>
                <img className='vac-round-wplogo' src={require('./images/light_weight_logo.png')} alt='VIEWCATEGORYLOGO1' title='water proof'></img>
                <img className='vac-round-mslogo' src={require('./images/most_searched_logo.png')} alt='VIEWCATEGORYLOGO1' title='most searched'></img>
                <img className='vac-round-bslogo' src={require('./images/best_seller_logo.png')} alt='VIEWCATEGORYLOGO1' title='best seller'></img>
                <img className='vac-round-slogo' src={require('./images/celebrity_fav_logo.png')} alt='VIEWCATEGORYLOGO1' title='sale'></img>
                <h3 className='vac-rounddiamond-name' >Round Diamond Mangalsutra Bracelet</h3>
                <h3 className='vac-round-price' >₹ 1,250.00 INR</h3>



  
              </div>
            </div>
)}
{viewcategory4 &&(
            <div className='viewcategory4' >
              <button className='vac-viewall-btn' >VIEW ALL</button>
              <div className='vac-divine-chld' onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)} >
                <img className='vac-divine-img' src={isHovered?classicevileyehvr : classicevileye} alt='VIEWCATEGORY' ></img>
                <img className='vac-divine-lwlogo' src={require('./images/light_weight_logo.png')} alt='VIEWCATEGORYLOGO1' title='light weight' ></img>
                <img className='vac-divine-wplogo' src={require('./images/water_proof_logo.png')} alt='VIEWCATEGORYLOGO1' title='water proof'></img>
                <img className='vac-divine-mslogo' src={require('./images/most_searched_logo.png')} alt='VIEWCATEGORYLOGO1' title='most searched'></img>
                <img className='vac-divine-bslogo' src={require('./images/best_seller_logo.png')} alt='VIEWCATEGORYLOGO1' title='best seller'></img>
                <img className='vac-divine-slogo' src={require('./images/sale_logo.png')} alt='VIEWCATEGORYLOGO1' title='sale'></img>
                <h3 className='vac-classicEE-name' >Classic Evileye Bangle</h3>
                <h3 className='vac-divine-price' >₹ 1,000.00 INR</h3>
                



  
  
              </div>

              <div className='vac-cloud-chld' onMouseEnter={() => setIsHovered1(true)} onMouseLeave={() => setIsHovered1(false)}>
                <img className='vac-cloud-img' src={isHovered1?roundevileyehvr : roundevileye} alt='VIEWCATEGORY' ></img>
                
                <img className='vac-cloud-lwlogo' src={require('./images/trending_logo.png')} alt='VIEWCATEGORYLOGO1' title='light weight' ></img>
                <img className='vac-cloud-wplogo' src={require('./images/light_weight_logo.png')} alt='VIEWCATEGORYLOGO1' title='water proof'></img>
                <img className='vac-cloud-mslogo' src={require('./images/most_searched_logo.png')} alt='VIEWCATEGORYLOGO1' title='most searched'></img>
                <img className='vac-cloud-bslogo' src={require('./images/best_seller_logo.png')} alt='VIEWCATEGORYLOGO1' title='best seller'></img>
                <img className='vac-cloud-slogo' src={require('./images/celebrity_fav_logo.png')} alt='VIEWCATEGORYLOGO1' title='sale'></img>
                <h3 className='vac-roundEEWC-name' >Round Evil Eye Watch Charm</h3>
                <h3 className='vac-cloud-price' >₹ 1,000.00 INR</h3>
  

              </div>
              <div className='vac-zenith-chld' onMouseEnter={() => setIsHovered2(true)} onMouseLeave={() => setIsHovered2(false)} >
                <img className='vac-zenith-img' src={isHovered2?personalisedevileyehvr : personalisedevileye} alt='VIEWCATEGORY' ></img>
                <img className='vac-zenith-lwlogo' src={require('./images/trending_logo.png')} alt='VIEWCATEGORYLOGO1' title='light weight' ></img>
                <img className='vac-zenith-wplogo' src={require('./images/light_weight_logo.png')} alt='VIEWCATEGORYLOGO1' title='water proof'></img>
                <img className='vac-zenith-mslogo' src={require('./images/water_proof_logo.png')} alt='VIEWCATEGORYLOGO1' title='most searched'></img>
                <img className='vac-zenith-bslogo' src={require('./images/most_searched_logo.png')} alt='VIEWCATEGORYLOGO1' title='best seller'></img>
                <h3 className='vac-personalized-name' >Personalized Evil Eye Bracelet (With Initial)</h3>
                <h3 className='vac-zenith-price' >₹ 1,100.00 INR</h3>
  

              </div>
              <div className='vac-round-chld' onMouseEnter={() => setIsHovered3(true)} onMouseLeave={() => setIsHovered3(false)} >
                <img className='vac-round-img' src={isHovered3?eyeshapedevileyehvr : eyeshapedevileye} alt='VIEWCATEGORY' ></img>
                <img className='vac-round-lwlogo' src={require('./images/trending_logo.png')} alt='VIEWCATEGORYLOGO1' title='light weight' ></img>
                <img className='vac-round-wplogo' src={require('./images/light_weight_logo.png')} alt='VIEWCATEGORYLOGO1' title='water proof'></img>
                <img className='vac-round-mslogo' src={require('./images/most_searched_logo.png')} alt='VIEWCATEGORYLOGO1' title='most searched'></img>
                <img className='vac-round-bslogo' src={require('./images/best_seller_logo.png')} alt='VIEWCATEGORYLOGO1' title='best seller'></img>
                <img className='vac-round-slogo' src={require('./images/celebrity_fav_logo.png')} alt='VIEWCATEGORYLOGO1' title='sale'></img>
                <h3 className='vac-eyeshaped-name' >Eye-Shaped Evil Eye Watch Belt</h3>
                <h3 className='vac-round-price' >₹ 1,000.00 INR</h3>



  
              </div>
            </div>
)}


{viewcategory1 &&(
            <div className='viewcategory1' >
              <button className='vac-viewall-btn' >VIEW ALL</button>
              <div className='vac-divine-chld' onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)} >
                <img className='vac-divine-img' src={isHovered?divineimghover : divineimg} alt='VIEWCATEGORY' ></img>
                <img className='vac-divine-lwlogo' src={require('./images/light_weight_logo.png')} alt='VIEWCATEGORYLOGO1' title='light weight' ></img>
                <img className='vac-divine-wplogo' src={require('./images/water_proof_logo.png')} alt='VIEWCATEGORYLOGO1' title='water proof'></img>
                <img className='vac-divine-mslogo' src={require('./images/most_searched_logo.png')} alt='VIEWCATEGORYLOGO1' title='most searched'></img>
                <img className='vac-divine-bslogo' src={require('./images/best_seller_logo.png')} alt='VIEWCATEGORYLOGO1' title='best seller'></img>
                <img className='vac-divine-slogo' src={require('./images/sale_logo.png')} alt='VIEWCATEGORYLOGO1' title='sale'></img>
                <h3 className='vac-divine-name' >Divine Hoops</h3>
                <h3 className='vac-divine-price' >₹ 1,250.00 INR</h3>
                



  
  
              </div>

              <div className='vac-cloud-chld' onMouseEnter={() => setIsHovered1(true)} onMouseLeave={() => setIsHovered1(false)}>
                <img className='vac-cloud-img' src={isHovered1?bigboldcloudhoopshvr : bigboldcloudhoops} alt='VIEWCATEGORY' ></img>
                
                <img className='vac-cloud-lwlogo' src={require('./images/trending_logo.png')} alt='VIEWCATEGORYLOGO1' title='light weight' ></img>
                <img className='vac-cloud-wplogo' src={require('./images/light_weight_logo.png')} alt='VIEWCATEGORYLOGO1' title='water proof'></img>
                <img className='vac-cloud-mslogo' src={require('./images/most_searched_logo.png')} alt='VIEWCATEGORYLOGO1' title='most searched'></img>
                <img className='vac-cloud-bslogo' src={require('./images/best_seller_logo.png')} alt='VIEWCATEGORYLOGO1' title='best seller'></img>
                <img className='vac-cloud-slogo' src={require('./images/celebrity_fav_logo.png')} alt='VIEWCATEGORYLOGO1' title='sale'></img>
                <h3 className='vac-cloud-name' >Big Bold Clound Hoops</h3>
                <h3 className='vac-cloud-price' >₹ 1,250.00 INR</h3>
  

              </div>
              <div className='vac-zenith-chld' onMouseEnter={() => setIsHovered2(true)} onMouseLeave={() => setIsHovered2(false)} >
                <img className='vac-zenith-img' src={isHovered2?zenithhoopshvr : zenithhoops} alt='VIEWCATEGORY' ></img>
                <img className='vac-zenith-lwlogo' src={require('./images/trending_logo.png')} alt='VIEWCATEGORYLOGO1' title='light weight' ></img>
                <img className='vac-zenith-wplogo' src={require('./images/light_weight_logo.png')} alt='VIEWCATEGORYLOGO1' title='water proof'></img>
                <img className='vac-zenith-mslogo' src={require('./images/water_proof_logo.png')} alt='VIEWCATEGORYLOGO1' title='most searched'></img>
                <img className='vac-zenith-bslogo' src={require('./images/most_searched_logo.png')} alt='VIEWCATEGORYLOGO1' title='best seller'></img>
                <h3 className='vac-zenith-name' >Zenith Hoop Earrings</h3>
                <h3 className='vac-zenith-price' >₹ 1,250.00 INR</h3>
  

              </div>
              <div className='vac-round-chld' onMouseEnter={() => setIsHovered3(true)} onMouseLeave={() => setIsHovered3(false)} >
                <img className='vac-round-img' src={isHovered3?rounddivinehvr : rounddivine} alt='VIEWCATEGORY' ></img>
                <img className='vac-round-lwlogo' src={require('./images/trending_logo.png')} alt='VIEWCATEGORYLOGO1' title='light weight' ></img>
                <img className='vac-round-wplogo' src={require('./images/light_weight_logo.png')} alt='VIEWCATEGORYLOGO1' title='water proof'></img>
                <img className='vac-round-mslogo' src={require('./images/most_searched_logo.png')} alt='VIEWCATEGORYLOGO1' title='most searched'></img>
                <img className='vac-round-bslogo' src={require('./images/best_seller_logo.png')} alt='VIEWCATEGORYLOGO1' title='best seller'></img>
                <img className='vac-round-slogo' src={require('./images/celebrity_fav_logo.png')} alt='VIEWCATEGORYLOGO1' title='sale'></img>
                <h3 className='vac-round-name' >Round Divine Hoops</h3>
                <h3 className='vac-round-price' >₹ 1,250.00 INR</h3>



 
              </div>
            </div>
)}
        </div>
        
        <div className='testimonials' >
          <h3 className='tm-mainhead' >TESTIMONIAL'S</h3>
          <div className='test-maindiv' >
            <div className='test-videodiv1' >
              <video height="620" width="328" controls autoPlay className='test-video1-style' >
              <source src={Video1} type="video/mp4" />
              </video>
              <h3 className='test-video1-txt' >BUY NOW</h3>
            </div>
            
            <div className='test-videodiv2' >
              <video height="620" width="328" controls autoPlay className='test-video1-style' >
                <source src={Video2} type="video/mp4" />
              </video>
              <h3 className='test-video1-txt' >BUY NOW</h3>
            </div>
            <div className='test-videodiv3' >
            <video height="620" width="328" controls autoPlay className='test-video1-style' >
                <source src={Video3} type="video/mp4" />
              </video>
              <h3 className='test-video1-txt' >BUY NOW</h3>
            </div>
            <div className='test-videodiv4' >
            <video height="620" width="328" controls autoPlay className='test-video1-style' >
                <source src={Video4} type="video/mp4" />
              </video>
              <h3 className='test-video1-txt' >BUY NOW</h3>
            </div>
          </div>
        </div>


        <div className='reviewpages' >
          <h3 className='rp-mainhead' >All reviews page</h3>
          <select className='rp-select'>
            <option>Recent</option>
            <option>Highest</option>
            <option>Lowest</option>
            <option>Review with media</option>
          </select>
          <div className='rp-maindiv' >
            <div className='rp-review-1' >
              <img src={require('./images/review1.png')} alt='REVIEW' className='rp-review1-img' ></img>
              <img src={require('./images/5star.png')} alt='REVIEW' className='rp-5star-img' ></img>
              <h3 className='rp-review1-date' >07/11/2024</h3>
              <h3 className='rp-review1-name' >Kiran</h3>
              <p className='rp-review1-content' >Beautifully crafted .. just loved it</p>
            </div>
            <div className='rp-review-2' >
              <img src={require('./images/review2.png')} alt='REVIEW' className='rp-review1-img' ></img>
              <img src={require('./images/5star.png')} alt='REVIEW' className='rp-5star2-img' ></img>
              <h3 className='rp-review2-date' >05/12/2024</h3>
              <h3 className='rp-review2-name' >Aparajita</h3>
              <p className='rp-review2-content' >Amazing</p>
            </div>
            <div className='rp-review-3' >
              <img src={require('./images/review5.png')} alt='REVIEW' className='rp-review1-img' ></img>
              <img src={require('./images/5star.png')} alt='REVIEW' className='rp-5star3-img' ></img>
              <h3 className='rp-review3-date' >05/12/2024</h3>
              <h3 className='rp-review3-name' >Pinaz</h3>
              <p className='rp-review3-content' >Beautiful and elegant looking..Happy with the purchase</p>
            </div>

          </div>

        </div>
        
        <div className={`freeshipping ${Isvisible ? "fade-in" : ""}`} ref={divRef} >
          <div className='fs-freeshipping-div'>
                <img src={require('./images/FS-1.png')} alt='fs-freeshipping' className='fs-freeshipping-img' ></img>
                <h3 className='fs-freeshipping-txt' >FREE SHIPPING ON <br></br>PREPAID ORDERS</h3>
          </div>

          <div className='fs-cod-div'>
                <img src={require('./images/FS-2.png')} alt='fs-freeshipping' className='fs-cod-img' ></img>
                <h3 className='fs-cod-txt' >COD AVAILABLE</h3>
          </div>

          <div className='fs-qty-div'>
                <img src={require('./images/FS-3.png')} alt='fs-freeshipping' className='fs-qty-img' ></img>
                <h3 className='fs-qty-txt' >PREMIUM QUALITY</h3>
          </div>

          <div className='fs-support-div'>
                <img src={require('./images/FS-4.png')} alt='fs-freeshipping' className='fs-support-img' ></img>
                <h3 className='fs-support-txt' >LIVE CUSTOMER<br></br>SUPPORT</h3>
          </div>

        </div>

        <div className='advideo' >
        <video height="607" width="1519" autoPlay loop muted className='advideo-video' >
                <source src={Videoad} type="video/mp4" />
              </video>
        </div>

        
        
        <div className='footer1' >
            <img src={require('./images/UPAKARNAHOME.gif')} alt='TRENDING' className='ft-upakarna-gif' ></img>
            <h3 className='ft-about-txt' >ABOUT US</h3>
            <p className='ft-about-txt-para'>A jewellery brand blending tradition with<br></br>
               innovation.Committed to sustainability <br></br>and affordability, we aim
                to make luxury<br></br> accessible to all. Founded in 2019,<br></br> 
                Upakarna has grown a loyal clientele and<br></br> remains dedicated
                 to its values. <u>Learn<br></br>More</u></p>
            <h3 className='ft-links-txt' >USEFUL LINKS</h3>
                <h3 className='ftlinks-order-txt' >My Order Status</h3>
                <h3 className='ftlinks-ship-txt' >Shipping Policy</h3>
                <h3 className='ftlinks-return-txt' >Returns and Exchanges</h3>
                <h3 className='ftlinks-terms-txt' >Terms of Service</h3>
                <h3 className='ftlinks-privacy-txt' >Privacy Policy</h3>
                <h3 className='ftlinks-contact-txt' >Contact Us</h3>
                <h3 className='ftlinks-faq-txt' >FAQ's</h3>

            <h3 className='ft-member-txt' >BECOME A MEMBER</h3>
                <p className='ft-member-txt-para' >Join us for free and discover exclusive access <br></br> to our biggest drops, discounts, and more</p>
                <input type='email' className='ft-member-email'placeholder='Your E-mail'></input>

            <h3 className='ft-follow-txt' >FOLLOW US</h3>

            <div className='ft-follow-fb-div' >
                  <img src={require('./images/facebook-logo.png')} alt='FOLLOW' className='ft-facebook-logo' ></img>
            </div>

            <div className='ft-follow-th-div' >
                  <img src={require('./images/threads-logo.png')} alt='FOLLOW' className='ft-threads-logo' ></img>

            </div>
            <div className='ft-follow-insta-div' >
                  <img src={require('./images/insta-logo.png')} alt='FOLLOW' className='ft-insta-logo' ></img>

            </div>
            <div className='ft-follow-pinterest-div' >
                  <img src={require('./images/pinterest-logo.png')} alt='FOLLOW' className='ft-pinterest-logo' ></img>

            </div>
            <div className='ft-follow-yt-div' >
                  <img src={require('./images/yt-logo.png')} alt='FOLLOW' className='ft-yt-logo' ></img>

            </div>
                

          
        </div>
    </div>
    
  )
}

export default Home;
