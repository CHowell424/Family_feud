import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import data from './questions.json';
import Board from "./components/board";
function Answers(){
    const {number} = useParams();
    const [current, setcurrent]=useState(data[number]);
  const [display, setDisplay] = useState(<div></div>)
  const click = (event)=>{
    event.preventDefault();
    setcurrent(data[data.indexOf(current)+1])
  }

  useEffect(()=>{
    setDisplay(<div></div>)
    setDisplay(<Board answer ={true} current={current} setcurrent={setcurrent}/>)
  },[current])
    return(<div><p>{current.question}</p>{display}</div>)
}

export default Answers;