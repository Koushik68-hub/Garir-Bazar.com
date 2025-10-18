import React from 'react'
import { FaSearch, FaBars } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { IoSpeedometerOutline } from "react-icons/io5";
import Card from "./Card.json"
import Design from "./design.json"
import Logo from "./logo.json"

const Child = () => {
  return (
    <div>
    <div className="flex p-2 bg-gray-200 items-center place-content-between lg:p-4">
        <div className="flex gap-2">
        <details className="bg-green-700 px-2 rounded-full lg:px-[20px] lg:py-2 text-white lg:font-semibold lg:hover:bg-green-900">
            <summary>BDT</summary>
            <p>USD</p>
        </details>
        <details className="bg-green-700 px-2 rounded-full lg:px-[20px] lg:py-2 text-white lg:font-semibold lg:hover:bg-green-900">
            <summary>English</summary>
            <p>Bangla</p>
        </details>
        </div>
        <div className="flex items-center ">
            <input type='text' placeholder="Search Here" className="bg-white border-[0.5px] w-[120px] lg:w-[200px] lg:h-[30px]"></input>
            <FaSearch className="bg-white h-[25.5px] w-[30px] p-[6px] border lg:h-[30px] lg:w-[40px]"/>
            <div>
                <a href="#" className="mx-2 hover:text-red-500 lg:bg-red-600 lg:p-1 lg:rounded-full lg:text-white lg:px-3 lg:py-2 lg:hover:text-white lg:hover:bg-red-900 lg:font-semibold">Sign In</a>
            </div>
        </div>
        
    </div>
        <div className="flex p-4 bg-gray-200 items-center place-content-between">
            <div className="flex gap-4 items-center">
            <FaBars className="text-3xl" />
            <p className="text-red-500 font-semibold text-2xl lg:text-3xl">garir<span className="text-green-700">Bazar</span></p>
            </div>
            <button className="bg-green-700 py-1 px-4 lg:py-2 rounded-full text-white font-semibold lg:hover:bg-green-900">Sell Your Car</button>
        </div>
        <div className="relative w-full ">
  <img src="CarHero.jpg" alt="Hero Section Image"  className="w-full h-[600px] rounded-lg blur-xs" />
  <div className="absolute inset-0  justify-center">
    <h2 className="text-white text-2xl lg:text-3xl font-bold text-center mt-5 lg:mt-18">
      Find the Best Car Price in<span className='text-red-500'> Bangladesh</span>  
    </h2>
    <div className='h-[250px] w-[350px] bg-white mx-auto mt-4'>
        <h1 className="text-xl p-3 font-semibold text-red-500 border-b border-gray-700">Cars --</h1>
        <div className="flex border-b border-gray-700 place-content-evenly py-2 items-center">
            <p className='text-gray-500 '>BRAND</p>
            <p className="text-xl font-semibold">All</p>
            <a href="#" className="text-gray-500 ">Details</a>
        </div>

        <div className="flex border-b border-gray-700 place-content-evenly py-2 items-center">
            <p className='text-gray-500 '>MODEL</p>
            <p className="text-xl font-semibold text-gray-600">Select bran first</p>
            <a href="#" className="text-gray-500 ">Details</a>
        </div>

        <p className="text-center text-lg pt-2">Price Range</p>
        <div className="pl-[10%] py-2">
        <p className="px-2 text-gray-500">From <span className="text-black font-semibold"> ৳ 1 </span> To <span className="text-black font-semibold"> ৳ 135,000,001</span></p>
        <input className="w-[70%] px-[10px] " type="range" min="0" max="100"></input>
        </div>
    
        <button className="text-3xl text-white mt-10 bg-green-700 w-[350px] py-1 items-center rounded-full flex justify-center gap-2 lg:mt-8 lg:hover:bg-green-900"> < FaSearch className="text-2xl"/>Search  </button>

        <button className="text-3xl text-white mt-5 bg-red-600 w-[350px] py-1 text-center rounded-full lg:hover:bg-red-900">Sell Your Car</button>
    </div>
  </div>
  <img className="mx-auto mt-10 rounded-[10px] lg:w-[800px]" src="cars.jpg" alt="Cars Image"></img>

  <h1 className="text-center mt-10 text-xl font-semibold lg:text-3xl">Most recent cars for sale in <span className="text-red-600">Bangladesh</span></h1>
</div>

<div className="grid grid-cols-2 lg:grid-cols-4">
{Card.map((user)=> ( 
    <div key={user.id} className="bg-gray-200 m-2 shadow-xl" >
      <div className="p-1" >
        
        <img className="lg:w-full" src={user.image} alt={user.Title}></img>
        <p className="text-xl font-semibold leading-5 mt-2">{user.Title}</p>
        <p className="mt-4 text-sm">{user.Tag}</p>
        <p className="text-lg mt-1 text-red-600 font-semibold">{user.Price}</p>
        <div className="flex place-content-between mt-2">
        <p className="flex items-center"><FaLocationDot className="text-red-600"/>{user.Location}</p>
        <p className="flex items-center "><IoSpeedometerOutline className="text-red-600"/>{user.Milage}</p>
        </div>
      </div>

    </div>
    ))}
    </div>

    <div className="mt-10 grid grid-cols-3 lg:grid-cols-6">
      {Design.map((users)=> (
        <div key={users.id} className="bg-gray-200">
          <div className="text-center p-2 lg:p-5">
      <img src={users.image} alt={users.name}></img>
      <a href="#" className='font-semibold text-red-600 lg:text-lg'>{users.name}</a>
      </div>
      </div>
      ))}
      
    </div>
    <div className="mt-10 grid grid-cols-4 lg:grid-cols-4 ">
      {Logo.map((user)=> (
        <div key={user.id} className="bg-gray-200">
          <div className="text-center p-2 lg:p-10">
      <img src={user.logo} alt={user.name}></img>
      <a href="#" className='font-semibold text-red-600 lg:text-2xl  '>{user.name}</a>
      </div>
      </div>
      ))}
    </div>
      <div className="bg-green-700 text-center mt-10">
        <h1 className="font-semibold text-white pt-5 text-lg lg:text-2xl lg:pt-5">Subscribe to our newsletter</h1>
        
        <input className="border-1 w-[250px] border-white text-white my-2 p-1 lg:w-[400px] lg:h-[50px] lg:border-2 lg:my-4 " type="email" placeholder="Enter your email" required></input> <br/>
        <button className="mb-5 w-[250px] bg-red-600 text-white rounded-full text-lg lg:py-2">Subscribe</button>
       
      </div>

      <footer className="bg-gray-800 text-center font-semibold text-white py-5">
        <h1>© All rights reserved by KOUSHIK MODAK</h1>
      </footer>

    </div>
    
  )
}

export default Child
