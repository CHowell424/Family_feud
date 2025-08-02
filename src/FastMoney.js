import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import data from './questions.json';
import FastMoneyBoard from "./components/FastMoneyBoard";
function FastMoney(){
    const {number} = useParams();
    const numbers=number.split("-")
    const [current, setcurrent]=useState(data[numbers[0]]);
    const [display, setDisplay] = useState(<div></div>)
    const [aAndP, setAAndP] = useState({answers:[],points:[], total:0})
    
    const click = (event)=>{
      event.preventDefault();
      setcurrent(data[data.indexOf(current)+1])
    }


  useEffect(()=>{
    setDisplay(<div></div>)
    setDisplay(<FastMoneyBoard  data={data} numbers={numbers} aAndP={aAndP} setAAndP={setAAndP} answer ={true} current={current} setcurrent={setcurrent}/>)
  },[current])
    return(<div>{display}</div>)
}

export default FastMoney;