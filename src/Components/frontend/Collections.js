import React from 'react'
import Header from '../Header'
import Footer from '../Footer'
import { useSearchParams } from 'react-router-dom'
import '../frontend/Collections.css'


const Collections = () => {
  
  return (
    <div>
        <Header />

        
        <div  className='cl-pgs-div' >
            <a href={`/collections?page=1`} ><button className='cl-pg3-btn1' >1</button></a>
            <a href={`/collections?page=2`} ><button className='cl-pg3-btn1' >2</button></a>
       </div>
        <Footer />
    </div>
  )
}

export default Collections