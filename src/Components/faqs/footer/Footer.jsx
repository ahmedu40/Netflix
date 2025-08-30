import React from 'react'
import footerdata from "../../../content/footerLinks.json";
import Footers from './Footers';

const Footer = () => {
  return (
    <div className='mt-10 mb-16 sm:mx-auto sm:max-w-screen-lg'>
        <h1 className='text-[#6c6c6c]'>Question? Contact Us</h1>

        <div className='mx-10 grid grid-cols-2 sm:grid-cols-4'>
           {footerdata.columns.map ( (data) => (

            <Footers links= {data}/>
           ))} 

        </div>
      
    </div>
  )
}

export default Footer
