import React from 'react'
import { useState } from 'react';
import { AiOutlinePlus, AiOutlineClose } from "react-icons/ai";


const Faq = ({title, description}) => {

  const [show, setshow] = useState(false);
  return (
    <div className='mx-auto flex-col py-[2px] px-[2px] max-w-screen-md'> 
    <div className='sm:px6 my-[2px] flex justify-between bg-[#303030] py-4 px-[20px] sm:py-5'>
       <h1 className='text-lg sm:text-2xl px-1'>{title}</h1>
      { show ? (
       <AiOutlineClose 
       className="h-8 w-8 cursor-pointer py-1"
       onClick={() => setshow(!show)}

       /> 
      ): (
       <AiOutlinePlus 
       className="h-8 w-8 cursor-pointer"
       onClick={() => setshow(!show)}
       />
      ) 
    
    }
      
      </div>

      {show && (
       <div className='bg-[#303030]'>
        <p className='sm:px-6 px-2 py-4 text-lg sm:py-4 sm:text-2xl'>{description}</p>
      </div>
      )}
      
    </div>
  
     
  )
}

export default Faq
