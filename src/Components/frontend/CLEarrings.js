import React from 'react'
import Header from '../Header'
import Footer from '../Footer'
import { useState } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
//import a from "./images/"
//BANGLES CORNER
import CLevileyeB from "./images/classic_evileye_bangle.jpg"
import CLevileyeBH from "./images/classic_evileye_bangle_hvr.jpg"

import StuddedB from "./images/studded_bangle.jpg"
import StuddedBH from "./images/studded_bangle_hvr.jpg"

import StackableB from "./images/classic_stackable_bangle.jpg"
import StackableBH from "./images/classic_stackable_bangle_hvr.jpg"

import CLflowerB from "./images/classic_flower_bangle.jpg"
import CLflowerBH from "./images/classic_flower_bangle_hvr.jpg"

import BlackRomanB from "./images/black_roman_bangle.jpg"
import BlackRomanBH from "./images/black_roman_bangle_hvr.jpg"

import CLevileyegiftB from "./images/classic_evil_eye_bangle_gift_box.jpg"
import CLevileyegiftBH from "./images/classic_evil_eye_bangle_gift_box_hvr.jpg"

import CLheartB from "./images/classic_heart_bangle.jpg"
import CLheartBH from "./images/classic_heart_bangle_hvr.jpg"

import MOPB from "./images/mother_of_pearl_flower_bangle.jpg"
import MOPBH from "./images/mother_of_pearl_flower_bangle_hvr.jpg"

import SBLB from "./images/studded_buckle_link_bangle.jpg"
import SBLBH from "./images/studded_buckle_link_bangle_hvr.jpg"

import SHB from "./images/studded_heart_bangle.jpg"
import SHBH from "./images/studded_heart_bangle_hvr.jpg"

import CLheartGB from "./images/classic_heart_bangle_gift.jpg"
import CLheartGBH from "./images/classic_heart_bangle_gift_hvr.jpg"

import TTSB from "./images/twisted_tango_studded_link_bangle.jpg"
import TTSBH from "./images/twisted_tango_studded_link_bangle_hvr.jpg"

import CLsolidkada from "./images/classic_solid_men_kada.jpg"
import CLsolidkadaH from "./images/classic_solid_men_kada_hvr.jpg"

import CLminikada from "./images/classic_minimal_men_kada.jpg"
import CLminikadaH from "./images/classic_minimal_men_kada_hvr.jpg"


//ICONS
import trendingI from "./images/trending_logo.png"
import waterPI from "./images/water_proof_logo.png"
import BSI from "./images/best_seller_logo.png"
import LWI from "./images/light_weight_logo.png"
import SI from "./images/sale_logo.png"
import NI from "./images/new_in_logo.png"
import flexibleI from "./images/flexible_logo.png"
import FPI from "./images/founders_pick_logo.png"
import MLI from "./images/magnetic_lock_logo.png"
import MGI from "./images/most_gifted_logo.png"



const CLEarrings = () => {

    const [searchparams] = useSearchParams();
    const navigateto = useNavigate();
    const [isHovered, SetisHovered] = useState(false);
    const currentpage = searchparams.get('page') || '1';
    const [pricemodal, Setpricemodal] = useState(false);
    const [colormodal, Setcolormodal] = useState(false);
    const [producttypemodal, Setproducttypemodal] = useState(false);
    const [initialmodal, Setinitialmodal] = useState(false);
    const [sizemodal, Setsizemodal] = useState(false);
    const [ischecked, Setischecked] = useState(false);
    const [whitecolor, Setwhitecolor] = useState(false);
    const [goldcolor, Setgoldcolor] = useState(false);
    const [blackcolor, Setblackcolor] = useState(false);
    const [rosecolor, Setrosecolor] = useState(false);
    const [arrayid, Setarrayid] = useState([1,2,3,4,5,6,7,8,9,10,11,12,13,14]);
    const [pricefilter1, setpricefilter1] = useState('');
    const [pricefilter2, setpricefilter2] = useState('');
    

    const handlepricemodal = () => {
      Setpricemodal(!pricemodal);
    }

    

    const handlecolormodal = () => {
      Setcolormodal(!colormodal);
    }
    const handleproducttypemodal = () => {
      Setproducttypemodal(!producttypemodal);
    }
    const handleinitialmodal = () => {
      Setinitialmodal(!initialmodal);
    }
    const handlesizemodal = () => {
      Setsizemodal(!sizemodal);
    }

    const handlereload = (event) => {
      Setischecked(event.target.checked);
      window.location.reload();
    }

    
    //arrayid.push(7);
    //arrayid.splice(arrayid.indexOf(3), 1);
    
    //COLOR : WHITE :::1,5,8,10
    //COLOR : GOLD  :::2,6,11,14
    //COLOR : ROSE  :::4,9,13
    //COLOR : BLACK :::3,7,12
    

    const handlewhitecolor = () =>{
        Setwhitecolor(!whitecolor);
        if(whitecolor)
        {
          Setarrayid(prevArray => {
            const index = prevArray.lastIndexOf(1);
            if(index >-1){
              prevArray.splice(index,1)
            }
            return [...prevArray];
          })

          Setarrayid(prevArray => {
            const index = prevArray.lastIndexOf(5);
            if(index >-1){
              prevArray.splice(index,1)
            }
            return [...prevArray];
          })

          Setarrayid(prevArray => {
            const index = prevArray.lastIndexOf(8);
            if(index >-1){
              prevArray.splice(index,1)
            }
            return [...prevArray];
          })

          Setarrayid(prevArray => {
            const index = prevArray.lastIndexOf(10);
            if(index >-1){
              prevArray.splice(index,1)
            }
            return [...prevArray];
          })

          
        }
        else if(!whitecolor)
        {
          Setarrayid(prevArray => [...prevArray,1])
          Setarrayid(prevArray => [...prevArray,5])
          Setarrayid(prevArray => [...prevArray,8])
          Setarrayid(prevArray => [...prevArray,10])
        }   
    }

    const handlegoldcolor = () => {
      //2,6,11,14
      Setgoldcolor(!goldcolor);
      if(goldcolor)
      {
        Setarrayid(prevArray => {
          const index = prevArray.lastIndexOf(2);
          if(index >-1){
            prevArray.splice(index,1)
          }
          return [...prevArray];
        })
        Setarrayid(prevArray => {
          const index = prevArray.lastIndexOf(6);
          if(index >-1){
            prevArray.splice(index,1)
          }
          return [...prevArray];
        })
        Setarrayid(prevArray => {
          const index = prevArray.lastIndexOf(11);
          if(index >-1){
            prevArray.splice(index,1)
          }
          return [...prevArray];
        })
        Setarrayid(prevArray => {
          const index = prevArray.lastIndexOf(14);
          if(index >-1){
            prevArray.splice(index,1)
          }
          return [...prevArray];
        })
      }
      else if(!goldcolor)
      {
        Setarrayid(prevArray => [...prevArray,2])
        Setarrayid(prevArray => [...prevArray,6])
        Setarrayid(prevArray => [...prevArray,11])
        Setarrayid(prevArray => [...prevArray,14])
      }
    }

    const handleblackcolor = () => {
      Setblackcolor(!blackcolor);
      //3,7,12
      if(blackcolor)
      {
        Setarrayid(prevArray => {
          const index = prevArray.lastIndexOf(3); 
          if(index >-1){
            prevArray.splice(index,1)
          }
          return [...prevArray];
        })

        Setarrayid(prevArray => {
          const index = prevArray.lastIndexOf(7);
          if(index >-1){
            prevArray.splice(index,1)
          }
          return [...prevArray];
        })

        Setarrayid(prevArray => {
          const index = prevArray.lastIndexOf(12);
          if(index >-1){
            prevArray.splice(index,1)
          }
          return [...prevArray];
        })
      }
      else if(!blackcolor)
      {
        Setarrayid(prevArray => [...prevArray,3])
        Setarrayid(prevArray => [...prevArray,7])
        Setarrayid(prevArray => [...prevArray,12])
      }
    }

    const handlerosecolor = () =>{
      Setrosecolor(!rosecolor);
      //4,9,13
      if(rosecolor)
      {
        Setarrayid(prevArray => {
          const index = prevArray.lastIndexOf(4);
          if(index >-1){
            prevArray.splice(index,1)
          }
          return [...prevArray];
        })

        Setarrayid(prevArray => {
          const index = prevArray.lastIndexOf(9);
          if(index >-1){
            prevArray.splice(index,1)
          }
          return [...prevArray];
        })

        Setarrayid(prevArray => {
          const index = prevArray.lastIndexOf(13);
          if(index >-1){
            prevArray.splice(index,1)
          }
          return [...prevArray];
        })
      }
      else if(!rosecolor)
      {
        Setarrayid(prevArray => [...prevArray,4])
        Setarrayid(prevArray => [...prevArray,9])
        Setarrayid(prevArray => [...prevArray,13])
      }

    }

    

    
    console.log("updated array :", arrayid);
    console.log("updated input field 1 :", pricefilter1)
    console.log("updated input field 2 :", pricefilter2)

    const clothes =[
        {
          id:"1",
          name:"1.Classic Evileye Bangle ",
          price:5000,
          img:CLevileyeB,
          imghvr:CLevileyeBH,
          i1:trendingI,
          i2:waterPI,
          i3:BSI,
          i4:LWI,
          i5:SI,
          i6:LWI,
          color:"white"
        },  
        {
          id:"2",
          name:"2.Studded Bangle", 
          price:3000,
          img:StuddedB,
          imghvr:StuddedBH,
          i1:trendingI,
          i2:waterPI,
          i3:BSI,
          i4:LWI,
          i5:SI,
          color:"gold"
        },
        {
          id:"3",
          name:"3.Stackable Bangle",
          price:2800,
          img:StackableB,
          imghvr:StackableBH,
          i1:trendingI,
          i2:waterPI,
          i3:BSI,
          i4:LWI,
          i5:SI ,
          color:"black"
        },
        {
          id:"4",
          name:"4.Classis Flower Bangle",
          price:600,
          img:CLflowerB,
          imghvr:CLflowerBH,
          i1:trendingI,
          i2:waterPI,
          i3:BSI,
          i4:LWI,
          i5:SI ,
          color:"rose"
        },
        {
          id:"5",
          name:"5.Black Roman Bangle",
          price:1200,
          img:BlackRomanB,
          imghvr:BlackRomanBH,
          i1:trendingI,
          i2:waterPI,
          i3:BSI,
          i4:LWI,
          i5:SI,
          color:"white"
        },
        {
          id:"6",
          name:"6.Classis Evil Eye Bangle + Gift Box",
          price:500,
          img:CLevileyegiftB,
          imghvr:CLevileyegiftBH,
          i1:trendingI,
          i2:waterPI,
          i3:BSI,
          i4:LWI,
          i5:SI,
          color:"gold"
        },
        {
          id:"7",
          name:"7.Classic Heart Bangle",
          price:800,
          img:CLheartB,
          imghvr:CLheartBH,
          i1:trendingI,
          i2:waterPI,
          i3:BSI,
          i4:LWI,
          i5:SI,
          color:"black"
        },
        {
          id:"8",
          name:"8.Studded Buckle Link Bangle",
          price:700,
          img:SBLB,
          imghvr:SBLBH,
          i1:trendingI,
          i2:waterPI,
          i3:BSI,
          i4:LWI,
          i5:SI,
          color:"white"
        },
        {
          id:"9",
          name:"9.Mother OF Pearl Flower Bangle",
          price:5000,
          img:MOPB,
          imghvr:MOPBH,
          i1:trendingI,
          i2:waterPI,
          i3:BSI,
          i4:LWI,
          i5:SI,
          color:"rose"
        },
        {
          id:"10",
          name:"10.Studded Heart Bangle",
          price:2000,
          img:SHB,
          imghvr:SHBH,
          i1:trendingI,
          i2:waterPI,
          i3:BSI,
          i4:LWI,
          i5:SI,
          color:"white"
        },
        
        {
          id:"11",
          name:"11.Classic Heart Bangle + Gift Box",
          price:1700,
          img:CLheartGB,
          imghvr:CLheartGBH,
          i1:trendingI,
          i2:waterPI,
          i3:BSI,
          i4:LWI,
          i5:SI,
          color:"gold"
        },
        {
          id:"12",
          name:"12.Twisted Tango Studded Link Bangle",
          price:1500,
          img:TTSB,
          imghvr:TTSBH,
          i1:trendingI,
          i2:waterPI,
          i3:BSI,
          i4:LWI,
          i5:SI,
          color:"black"
        },
        {
          id:"13",
          name:"13.Classic Solid Men Kada",
          price:1000,
          img:CLsolidkada,
          imghvr:CLsolidkadaH,
          i1:trendingI,
          i2:waterPI,
          i3:BSI,
          i4:LWI,
          i5:SI,
          color:"rose"
        },
        {
          id:"14",
          name:"14.Classic Minimal Men Kada",
          price:1500,
          img:CLminikadaH,
          imghvr:CLminikada,
          i1:trendingI,
          i2:waterPI,
          i3:BSI,
          i4:LWI,
          i5:SI,
          color:"gold"
        },
        {
          id:"15",
          name:"15.temp",
          price:1900,
          img:CLminikadaH,
          imghvr:CLminikada,
          i1:trendingI,
          i2:waterPI,
          i3:BSI,
          i4:LWI,
          i5:SI,
          color:"gold"
        },
        
        
        
      ]
      
      /*const filteredpg1 = clothes.filter((cloth) => currentpage ==='1' ? arrayid.includes(Number(cloth.id)) : null)
      const filteredprice = clothes.filter(item => {
        const min = parseFloat(pricefilter1) || 0; // Default to 0 if empty
        const max = parseFloat(pricefilter2) || Infinity; // Default to Infinity if empty
        return item.price >= min && item.price <= max;

    });*/
    const filteredClothes = clothes.filter((cloth) => {
      
      const min = parseFloat(pricefilter1) || 0; 
      const max = parseFloat(pricefilter2) || Infinity; 
      const isPriceMatch = cloth.price >= min && cloth.price <= max;
  
      
      if (isPriceMatch) {
          return currentpage === '1' ? arrayid.includes(Number(cloth.id)) : true;
      }
  
      
      return false;
  });
  return (
    <div>
        <Header />
        <div className='clothes-bangles-heading' >
          <h5 className='clothes-bangles-heading-txt' >Bangles</h5>
          <div className='clothes-bangles-heading-link-div' >
            <h5 className='clothes-bangles-heading-link-txt' ><a href='/' >Home</a> / <a href='/collections/bangles' >Bangles</a></h5>

          </div>
          <div className='clothes-bangles-heading-img-div' >
            <div>
            <img src={require('./images/cuff_bangles_circle.png')} className='clothes-bangles-heading-img' />
            <h5 className='clothes-bangles-heading-img1-txt' >CUFF BANGLES</h5>
            </div>
            <div>
            <img src={require('./images/open_top_bangle_circle.png')} className='clothes-bangles-heading-img' />
            <h5 className='clothes-bangles-heading-img1-txt' >OPEN TOP BANGLES</h5>
            </div>
            <div>
            <img src={require('./images/closed_bottom_bangle_circle.png')} className='clothes-bangles-heading-img' />
            <h5 className='clothes-bangles-heading-img1-txt' >CLOSED BOTTOM BANGLES</h5>
            </div>
            
          </div>
        </div>
        


        {currentpage === '1' && (
    <div>
      
        <div className='clothes-main-div' >
        <div className='clothes-filter-main'  >
          <h5 className='clothes-filter-heading' >Filters</h5>
          <hr className='clothes-filtyer-hr' ></hr>

          <div className='clothes-filter-head-div' onClick={handlepricemodal} >
            <h5 className='clothes-filter-head' >Price</h5>
          </div>
          {pricemodal &&(
            <div>
              <div className='clothes-filter-head-visible' style={{"height":"20px"}}  >
                  <input type='text' className='clothes-filter-head-input1' value={pricefilter1} onChange={(e) => setpricefilter1(e.target.value)} placeholder='0' ></input>
                  <p className='clothes-filter-head-to' >to</p>
                  <input type='text' className='clothes-filter-head-input2' value={pricefilter2} onChange={(e) => setpricefilter2(e.target.value)} placeholder='0'  ></input>

              </div>
            </div>
          )}
          
          <hr className='clothes-filtyer-hr' ></hr>

          <div className='clothes-filter-head-div' onClick={handlecolormodal} >
            <h5 className='clothes-filter-head' >Color</h5>
          </div>
          {colormodal &&(
            <div>
              <div className='clothes-filter-head-visible' style={{"height":"150px"}}   >
            <button className='clothes-filter-color-button' onClick={handlewhitecolor} style={{"background-color" : "white", "border" : "0.5px solid"}} ></button>
            {whitecolor &&(
              <div className='clothes-filter-white-modal' >
              </div>
            )}
            <button className='clothes-filter-color-button' onClick={handlegoldcolor} style={{"background-color" : "gold"}} ></button>
            {goldcolor &&(
              <div className='clothes-filter-gold-modal' >

              </div>
            )}
            <button className='clothes-filter-color-button' onClick={handleblackcolor} style={{"background-color" : "black"}} ></button>
            {blackcolor &&(
              <div className='clothes-filter-black-modal' >

              </div>
            )}
            <button className='clothes-filter-color-button' onClick={handlerosecolor} style={{"background-color" : "#F6C4AD"}} ></button>
            {rosecolor &&(
              <div className='clothes-filter-rose-modal' >

              </div>
            )}
                           
              </div>
            </div>
          )}

          

          <hr className='clothes-filtyer-hr'  ></hr>

          <div className='clothes-filter-head-div' onClick={handleproducttypemodal} >
            <h5 className='clothes-filter-head' >Product Type</h5>
          </div>
          {producttypemodal &&(
            <div>
              <div className='clothes-filter-head-visible' style={{"height":"10px"}} >
                <div>
                      <input type='checkbox' style={{"cursor":"pointer"}} checked={ischecked} onChange={handlereload} ></input>
                      <p style={{"position":"absolute","bottom":"-17px","left":"70px","fontFamily":"Crimson text,san-serif"}} onClick={handlereload} >Bangles</p>
                </div>
                
              </div>
            </div>
          )}

          <hr className='clothes-filtyer-hr' ></hr>

          
          


        </div>
          <div className='clothes-grid' > 
          {filteredClothes.map((cloth) =>(
            <div key={cloth.id} className='cl-box-div' >
                <img src={isHovered === cloth.id ? cloth.imghvr : cloth.img} 
                    className='clothes-img' 
                    onMouseEnter={() => SetisHovered(cloth.id)} 
                    onMouseLeave={()=>SetisHovered(false)} 
                />
              

              <h5 className='clothes-name' >{cloth.name}</h5>
              <h5 className='clothes-price' >₹ {cloth.price}.00 INR</h5>
              <button className='clothes-btn' >ADD TO CART</button>
              <div className='clothes-icons' >
                <img src={cloth.i1} className='clothes-i' />
                <img src={cloth.i2} className='clothes-i' />
                <img src={cloth.i3} className='clothes-i' />
                <img src={cloth.i4} className='clothes-i' />
                <img src={cloth.i5} className='clothes-i' />
                <img src={cloth.i6} className='clothes-i' />
              </div>
            </div>
          ))}
          </div>
        </div>
    </div>
        )}

{currentpage === '2' && (
    <div>
        <div className='clothes-main-div' >
          <div className='clothes-grid' >
          {clothes.map((cloth) =>(
            <div key={cloth.id} className='cl-box-div' >
                <img src={isHovered === cloth.id ? cloth.imghvr : cloth.img} 
                    className='clothes-img' 
                    onMouseEnter={() => SetisHovered(cloth.id)} 
                    onMouseLeave={()=>SetisHovered(false)} 
                />
              

              <h5 className='clothes-name' >{cloth.name}</h5>
              <h5 className='clothes-price' >₹ {cloth.price}.00 INR</h5>
              <button className='clothes-btn' >ADD TO CART</button>
              <div className='clothes-icons' >
                <img src={cloth.i1} className='clothes-i' />
                <img src={cloth.i2} className='clothes-i' />
                <img src={cloth.i3} className='clothes-i' />
                <img src={cloth.i4} className='clothes-i' />
                <img src={cloth.i5} className='clothes-i' />
                <img src={cloth.i6} className='clothes-i' />
              </div>
            </div>
          ))}
          </div>
        </div>
    </div>
        )}

        <div  className='cl-pgs-div' >
            <a href={`/collections/bangles?page=1`} ><button className='cl-pg3-btn1' >1</button></a>
            <a href={`/collections/bangles?page=2`} ><button className='cl-pg3-btn1' >2</button></a>
       </div>
        <Footer />
    </div>
  )
}

export default CLEarrings