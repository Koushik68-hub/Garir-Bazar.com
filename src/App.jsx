// import { useState } from 'react'
// import './assets/index.css'
// import Main from "./componants/Items";
// import Data from "./data.json"
// import List from "./NewList/list"


/*  let items = [];
//  for(let i = 0; i < Data.length; i++){
//   items.push(<Main properties={Data[i].title} desText={Data[i].proName} price="$20" ratings="4.8"/>);
// }

items = Data.map((item, index) => <Main key={index} propertie={item.title} price={item.price} desText={item.proName} ratings={item.ratings} /> )

function App() {

  return <div>
      <h1 className="heading">New Collection</h1>
      {items}



  </div>
  
}  */  


// export default function App() {
//   return (
//   <>
//    <List/>
//   </>

//   )
// }


/* import React from 'react'


const users = [
  {
    name: "Koushik Modak",
    age: 20,
    phones : [{home: "01858785484"}, {office: "01856474838"}]
  },
  {
    name: "Komolesh Mohonto",
    age: 21,
    phones : [{home: "01858785674"}, {office: "01856473421"}]
  }
]


const App = () => {
  return (
    <div>
          <h1 className="text-3xl text-center bg-gray-300 py-4 font-semibold text-red-500 ">Hello Everyone</h1>
          {users.map((user, index) => (
                  <article className ="bg-yellow-300 text-xl h-[150px] pl-10 py-4" key ={index}> 
                  <h2>{user.name}</h2>
                  <h2>{user.age}
                    </h2>
                    {user.phones.map((phone, index) => (
                      <div key={index}>
                        {phone.home && <p>Home: {phone.home}</p>}
                        {phone.office && <p>Office: {phone.office}</p>}
                      </div>
                
                      ))}
                    </article>
          ))}</div>)
          
          } */

// import { useState,useEffect } from "react"

// import Products from "./componants/newListing"


// const products = [
//   {
//     id: 1,
//     title: 'Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops',
//     price: "$99.00",
//     description: "Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday",
//     category: "men's clothing",
//     image: "shirt-design.jpg",
//     rating: {
//       rate: 4.2,
//       count: 150
//     }
//   },
//   {
//     id: 2,
//     title: 'Mens Casual Premium Slim Fit Shirts',
//     price: "$50.00",
//     description: "Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday",
//     category: "men's clothing",
//     image: "shirt-desing2.jpg",
//     rating: {
//       rate: 4.2,
//       count: 150
//     }
//   },
//   {
//     id: 1,
//     title: 'Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops',
//     price: "$99.00",
//     description: "Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday",
//     category: "men's clothing",
//     image: "shirt-design.jpg",
//     rating: {
//       rate: 4.2,
//       count: 220
//     }
//   },
//   {
//     id: 1,
//     title: 'Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops',
//     price: "$99.00",
//     description: "Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday",
//     category: "men's clothing",
//     image: "shirt-design.jpg",
//     rating: {
//       rate: 4.2,
//       count: 220
//     }
//   },
//   {
//     id: 1,
//     title: 'Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops',
//     price: "$99.00",
//     description: "Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday",
//     category: "men's clothing",
//     image: "shirt-design.jpg",
//     rating: {
//       rate: 4.2,
//       count: 220
//     }
//   },
//   {
//     id: 1,
//     title: 'Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops',
//     price: "$99.00",
//     description: "Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday",
//     category: "men's clothing",
//     image: "shirt-desing2.jpg",
//     rating: {
//       rate: 4.2,
//       count: 220
//     }
//   },
// ]


// const App = () => {
//   return (
//     <div>
//       <h1 className="bg-gray-300 text-center text-2xl font-bold p-5">BD Store</h1>
//       <Products items={products}/>
//     </div>
//   )
// }

import React from 'react'
import { useState,useEffect } from "react"
import APICall from './componants/APICall';

const App = () => {
      const [count, setCount] = useState(0);

    
      useEffect(() => {
        console.log(count);

        return (() => {
          console.log(('Cleand Up!'))
        })
      },[count]);

      return(
        <div className=" grid grid-cols-1 justify-items-center mt-40 ">
          <h1 className="text-4xl my-5 font-semibold">Count: {count}</h1>
          <div className="flex justify-center gap-[10px]">
          <button className="border-[2px] px-[3px] border-green-500 text-xl " onClick={() => setCount(count + 1)}>Increment</button> 
          <button className="border-[2px] px-[3px] border-yellow-500 text-xl " onClick={() => setCount(0)}>Reset</button>
          <button className="border-[2px] px-[3px] border-red-500 text-xl " onClick={() => setCount(count - 1)} disabled={count == 0 ? true : false}>Decrement</button>
          </div>
          <APICall/>
        </div>
        
        
      )
  }



export default App