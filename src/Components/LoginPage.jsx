import React from 'react'
import { useForm,  } from "react-hook-form"

import { Link, Navigate, useNavigate } from 'react-router-dom'
import { auth } from '../lib/firebase';
import { signInWithEmailAndPassword } from 'firebase/auth';

const LoginPage = () => {
  const Navigate = useNavigate();


    const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();
  
  
  const onSubmit= async (data) => {

    try{

    const {email, password} = data
    const userCredentials = await signInWithEmailAndPassword(auth, email, password);

    Navigate("/browse");

    }

    catch(err){
      console.log(err)
      alert("Failed to log in: " + err.message);
    }
    
  }

  return (
    <div className='relative flex h-screen w-screen flex-col md:items-center md:justify-center rounded-2xl'>
      <img src="./images/home.jpeg" alt="" className='absolute -z-10  h-screen w-full object-cover sm:inline'/>

      <Link to="/">
        <img src="./images/mainlogo.svg" alt="" 
        className='absolute top-0 left-2 w-[100px] md:w-[150px]'/>
      </Link>

      <form onSubmit={handleSubmit(onSubmit)} className=' relative mt-24 space-y-8 rounded bg-black/75 py-10 px-6 md:mt-0 md:max-w-md md:px-14'>

      <h1 className='my-6 text-4xl font-semibold text-white'>Sign in</h1>
      <label htmlFor="" className='inline-block w-full'>
        <input {...register("email", { required: true })} type="email" className='form-control' />
        
        {errors.email &&(
          <p className='pt-2 text-sm text-orange-500'>
            This field is required
          </p>
        )}
      </label> 
      
       <label htmlFor="" className='inline-block w-full'>
        <input {...register("password", { required: true })} type="password" className='form-control' />
          {errors.password &&(
          <p className='pt-2 text-sm text-orange-500'>
            This field is required
          </p>
        )}
      </label>

      <button className='btn'>Sign In</button>
      <p className='text-lg text-[#8d8d8d]'>new to netflix? <Link to="/signup" className='text-blue-500 hover:underline'>Sign Up</Link></p>

      </form>
    </div>
  )
}

export default LoginPage
