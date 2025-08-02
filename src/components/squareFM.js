import { useEffect, useState} from "react";
import blank from "../Images/Blank.png";
import FMResults from "./FMResults";
function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

function SquareFM ({answerb, setOGDisplay, numbers, data, a,score,index, i, seti, current, setCurrent, reset,setReset, setAAndP, aAndP}){
    const click = (event)=>{

        setAAndP({answers:[...aAndP.answers,a],points:[...aAndP.points,Number(score)], total:aAndP.total+Number(score)})
            event.preventDefault();
            if(i+1 !=6){setCurrent(data[numbers[i+1]])}
            setOGDisplay(<div></div>)
            seti(i+1)
            //setAAndP({answers:[...aAndP.answers,a],points:[...aAndP.points,Number(score)], total:aAndP.total+Number(score)})
            sleep(1000).then(() => { setReset(!reset)});
        if(i+1>=6){
        sleep(2000).then(() => {
            setOGDisplay(<FMResults setAAndP={setAAndP} aAndP={aAndP}/>)
        });
            
        }
    }
    const [display,setDisplay]= useState(<img onClick={click} src={blank}/>)

    useEffect(()=>{

            setDisplay(<div className={`box${index+1}`}><p className="answer">{a}</p><p className="score">{score}</p></div>)
        
    },[])
    useEffect(()=>{
        console.log(aAndP)
    },[aAndP])
    return(<div onClick={click} className="section">
        {display}</div>
    )
}

export default SquareFM;