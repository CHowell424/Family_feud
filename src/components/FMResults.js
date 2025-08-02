import React, { useEffect, useState } from "react";

function FMResults({setAAndP, aAndP}){
    const [index,setindex]=useState(-1);
    const [index2,setindex2]=useState(-1);
    const [display,setDisplay] = useState(<p></p>);
    const [showAnswer,setShowAnswer]=useState(true);
    const click = (event)=>{
        if(showAnswer){
            setindex(index+1)
            console.log(index)
            setShowAnswer(!showAnswer)
        }else{
            setindex2(index2+1)
            console.log(index2)
            setShowAnswer(!showAnswer)
        }
    }

    useEffect(()=>{
            let number = 0;
            let number2 = 0;
            let CT = 0
            setDisplay(<div className="box">
                <div className="answerRow">
                    {aAndP.answers.map(a => {
                        if(number<=index){
                            number++
                            return(<p className="result">{a}</p>)
                        }else if(index>3){
                            return(<p className="result">TOTAL:</p>)
                        }
                    })}
                    
                </div>
                <div className="pointsRow">
                {aAndP.points.map(a => {
                        
                        if(number2<=index2){
                            CT+=a
                            number2++
                            return(<p className="result">{a}</p>)
                        }else if(index2>3){
                            return(<p className="result">{aAndP.total}</p>)
                        }
                    })}
                </div>
                <p className="rt">TOTAL:</p>
                <p className="rp">{CT}</p>
                </div>
            )
    },[index,showAnswer])
    return<div onClick={click} className="box">{display}</div>
}

export default FMResults