import { useEffect, useState} from "react";
import image1 from "../Images/1.png";
import image2 from "../Images/2.png";
import image3 from "../Images/3.png";
import image4 from "../Images/4.png";
import image5 from "../Images/5.png";
import image6 from "../Images/6.png";
import image7 from "../Images/72.png";
import image8 from "../Images/8.png";
import blank from "../Images/Blank.png";
import sound from './sounds/family-feud-good-answer-101soundboards.wav';

function Square ({a,score,index, increaseCount, answerCount, continueButton, setContinueButton, continueButtonClick}){
    const url = window.location.href;
    const answer = url.includes("answers")
    const fast = url.includes("fastmoney")
    const click = (event)=>{
        new Audio(sound).play();
        setDisplay(<div className={`box${index+1}`}><p className="answer">{a}</p><p className="score">{score}</p></div>)
    }
    document.addEventListener('keydown', function(event) {
        if(event.key == index+1){
            new Audio(sound).play();
            setDisplay(<div className={`box${index+1}`}><p className="answer">{a}</p><p className="score">{score}</p></div>)
        }
      });
    const [display,setDisplay]= useState(<img onClick={click} src={blank}/>)
    const fastclick = (event)=>{
        if(fast){
            
        }
    }

    useEffect(()=>{
        console.log(a)
        if(!answer && !fast){
        switch(index){
            case 0:
                setDisplay(<div className={`Image${index+1}`}><img onClick={click} src={image1}/></div>);
                break;
            case 1:
                setDisplay(<div className={`Image${index+1}`}><img onClick={click} src={image2}/></div>);
                break;
            case 2:
                setDisplay(<div className={`Image${index+1}`}><img onClick={click} src={image3}/></div>);
                break;
            case 3:
                setDisplay(<div className={`Image${index+1}`}><img onClick={click} src={image4}/></div>);
                break;
            case 4:
                setDisplay(<div className={`Image${index+1}`}><img onClick={click} src={image5}/></div>);
                break;
            case 5:
                setDisplay(<div className={`Image${index+1}`}><img onClick={click} src={image6}/></div>);
                break;
            case 6:
                setDisplay(<div className={`Image${index+1}`}><img onClick={click} src={image7}/></div>);
                break;
            case 7:
                setDisplay(<div className={`Image${index+1}`}><img onClick={click} src={image8}/></div>);
                break;

        }}else{
            setDisplay(<div className={`box${index+1}`}><p className="answer">{a}</p><p className="score">{score}</p></div>)
        }
    },[])
    return(<div className="section">
        {display}</div>
    )
}

export default Square;