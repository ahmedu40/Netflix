import React from 'react'

const Feature = ({title, description, image,video, id}) => {
  return (
    <div className={`relative mx-auto flex max-w-screen-lg flex-col items-center justify-center ${id %2 !== 0 ? "sm:flex-row" : "sm:flex-row-reverse"} space-y-4`}>
      <div className='mt-1 flex-1 space-y-4 tracking-wider'>
        <h2 className='max-w-lg text-center text-4xl font-bold sm:text-4xl'>{title}</h2>
        <p className='text-center text-2xl tracking-normal'>{description}</p>
      </div>

      <div className='relative flex-1 '>
        <img src={`/images/${image}`} alt={title} />
        <video className='absolute top-1 -z-10 sm:top-20 sm:left-16 sm:w-96' loop autoPlay src={`/images/${video}`}></video>
      </div>
    </div>
  )
}

export default Feature
