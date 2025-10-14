import { StrictMode } from 'react'

// const price = "5000 Taka"
const date = new Date();
const dateName = date.getDate();
const monthName = date.getMonth();
const currentYear = date.getFullYear();

function Main(props) {
   const{properties, desText, price, ratings} = props;
  return <div className='main'>
    <h1 className="heading">{properties}</h1>
      <h1 className="cardTitle">{desText}</h1>
      <p className="cardPp">Price:- {price}</p>
      <p className="ratings">{ratings}</p>
      <p className="cardDate" >{dateName +  "/" + monthName + "/" + currentYear }</p>
  </div>
}

export default Main;