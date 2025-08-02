import { useEffect, useState } from "react";
import Square from "../components/square";
import SquareFM from "./squareFM";
import FMResults from "./FMResults";
function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
  
function FastMoneyBoard ({data, numbers, current, answer, setcurrent, setAAndP, aAndP}){
    const [reset,setReset] = useState(true)
    const [index, setIndex] = useState(0)
    const[answerB,setAnswerB]=useState("");
    const [display, setDisplay]=useState(current.answers.map((element) => {
        return(<SquareFM answerb={answerB} setAnswerB={setAnswerB}  setReset={setReset} reset={reset} numbers={numbers} data={data} setAAndP={setAAndP} aAndP={aAndP} i={index} current={current} setCurrent={setcurrent} seti={setIndex} a={element.a} score={element.points} index={current.answers.indexOf(element)}/>)
    }))
    const changeHandle = (event)=>{
        setAnswerB(event.target.value)
    }
    const click = (event)=>{
        setAnswerB(answerB)
        
        setAAndP({answers:[...aAndP.answers,answerB],points:[...aAndP.points,0], total:aAndP.total+0})
            event.preventDefault();
            if(index+1 !=6){setcurrent(data[numbers[index+1]])}
            setDisplay(<div></div>)
            setIndex(index+1)
            //setAnswerB("")
            //setAAndP({answers:[...aAndP.answers,a],points:[...aAndP.points,Number(score)], total:aAndP.total+Number(score)})
            sleep(2000).then(() => { setReset(!reset);setAnswerB("")});
        if(index+1>=6){
        sleep(4000).then(() => {
            setDisplay(<FMResults setAAndP={setAAndP} aAndP={aAndP}/>)
        });
            
        }
    }
    
    useEffect(()=>{
        setDisplay(current.answers.map((element) => {
            return(<SquareFM setAnswerB={setAnswerB} answerb={answerB} setOGDisplay={setDisplay}  setReset={setReset} reset={reset} numbers={numbers} data={data} setAAndP={setAAndP} aAndP={aAndP} i={index} current={current} setCurrent={setcurrent} seti={setIndex} a={element.a} score={element.points} index={current.answers.indexOf(element)}/>)
        }))
    },[current, reset,answerB])

    return(<div><p>{current.question}</p>
    <input onChange={changeHandle} value={answerB}></input><div className="fastmoney">
        <div className="b">

        {display}
        </div>
        <div className="x" onClick={click}><p></p></div>
    </div></div>)
}

export default FastMoneyBoard;