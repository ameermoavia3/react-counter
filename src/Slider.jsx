import Form from "react-bootstrap/Form";
import { useState } from "react";

const btn1 = {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  gap: "10px",
  marginTop: "20px",
};

const para = {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  marginTop: "20px",

  wordSpacing: "10px",
};

function Slider() {
  const [count, setCount] = useState(0);

  const [reset, setReset]=useState()
  

  const todayDate = new Date();
  const futureDate = new Date(todayDate);
  futureDate.setDate(todayDate.getDate() + count);

  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  const getDay = days[futureDate.getDay()];

  const getMonths = months[futureDate.getMonth()];

  const getDate = futureDate.getDate();
  const getFullyear = futureDate.getFullYear();
  const todayText = "Today is Mon Jun 21 2027";
  return (
    <>
      <div className="rangeHandler">
        
        <Form.Range value={count} onChange={(e) => setCount(Number(e.target.value))}/>


          

        <div style={btn1}>
          <button onClick={() => setCount((prev) => (prev > 0 ? prev - 1 : 0))}>
            -
          </button>
          <button
            style={{
              width: "100px",
            }}
          >
            {count}
          </button>
          <button onClick={() => setCount((prev) => prev + 1)}>+</button>
        </div>

        <p style={para}>
          {count === 0
            ? todayText
            : `${count} days from today is ${getDay} ${getMonths} ${getDate} ${getFullyear}`}
        </p>
        <button
          style={{
            marginTop: "10px",
          }} onClick={()=>{setCount(0)}}
        >
          Reset
        </button>
      </div>
    </>
  );
}

export default Slider;
