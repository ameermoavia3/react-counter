import { useState } from 'react'

import './App.css'
import Slider from "./Slider";



const  heading = {
  textAlign:"center",
  marginTop:"50px"
}

const btn = {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  gap: "10px",
  marginTop: "30px"
}

const btn1 = {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  gap: "10px",
  marginTop: "20px"
}

const para = {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  marginTop: "30px",
  margin: 0   
}


function App() {

  

  const [count, setCount] = useState(0)

  const [step, setStep] = useState(0)

  const todayDate = new Date();
  const futureDate = new Date(todayDate);
  futureDate.setDate(todayDate.getDate() + count);
  
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const months = ["Jan", "Feb","Mar", "Apr","May","jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  
  const getDay = days[futureDate.getDay()];
  
  
  const getMonths = months[futureDate.getMonth()];
  
  const getDate = futureDate.getDate();
  const getFullyear = futureDate.getFullYear();
  const todayText = "Today is Mon Jun 21 2027";



  
  return (
    <>
     <h1 style={heading}>Counter</h1>
     <div style={btn}>
      <button onClick={() => step > 1 ? setStep(step - 1): setStep(0)}>-</button>
      <p>Step: {step}</p>
      <button onClick={()=>{setStep(step + 1)}}>+</button>
     </div>

      <div style={btn1}>
     <button onClick={() => setCount(prev => (prev > 0 ? prev - 1 : 0))}>-</button>
      <p>Count: {count}</p>
     <button  onClick={() => setCount(prev => prev + 1)}>+</button>
     </div>

     <p style={para}>
      {
        count === 0
        ? todayText
        : `${count} days from today is ${getDay} ${getMonths} ${getDate} ${getFullyear}`
      }
  </p>
      <Slider />
    </>
  )
}

export default App




