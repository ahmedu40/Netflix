import axios from 'axios';
import React from 'react'
import { useState, useEffect } from 'react';
import { FaChevronLeft, FaChevronRight } from "react-icons/fa6";
import BASE_IMAGE_URL from '../../constatnt';
import { useRef } from 'react';


const Row = ({title, url}) => {

    const [movie, setMovie] = useState([]);
    const [scroll, setScroll] = useState(false);
    const rowref =  useRef();

    useEffect(() => {
    const fetchMovie = async () => {
      const {data} = await axios.get(url);
      setMovie(data.results);

    };

    fetchMovie();
  }, []);

  const handleScroll = (direction) => {

  setScroll(true);

  if(rowref.current){
    
    const { clientWidth, scrollLeft } = rowref.current;
    const scrollTo = direction === "left"
    ? scrollLeft - clientWidth 
    : scrollLeft + clientWidth;

    rowref.current.scrollTo({left: scrollTo, behavior: "smooth"});

  }

  };

  return (
    <div className='h-40'>
      <h2 className='text-lg font-bold'>{title}</h2>

      <div className='group relative md:ml-2'>
        <FaChevronLeft className={`${!scroll && "hidden" } absolute top-0 bottom-12 left-2 z-40 m-auto h-9 w-9 cursor-pointer opacity-0 hover:scale-125 group-hover:opacity-100`} onClick={() => handleScroll("left")}/>
        <div ref={rowref} className='flex items-center space-x-0 md:space-x-2.5 md:p-2 overflow-hidden'>
          {
            movie && movie.map((movies) => (
              <div className="relative min-w-[180px] md:mix-w-[260px] h-28 cursor-pointer md:h-36 md:hover:scale-105">
                <img src={
                BASE_IMAGE_URL + movies.backdrop_path || movies.posters_path
                } alt="" className='rounded-sm object-cover'/>
              </div>
            ))
          }
        </div>
        <FaChevronRight className='absolute top-0 bottom-12 right-2 z-40 m-auto h-9 w-9 cursor-pointer opacity-0 hover:scale-125 group-hover:opacity-100' onClick={() => handleScroll("right")}/>


      </div>
    </div>
  )
}

export default Row
