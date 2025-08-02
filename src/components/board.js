import { useEffect, useState } from "react";
import Square from "./square";
import x from "../Images/x_sign__by_dracoawesomeness_dflv0tg-pre.png";
import sound from "./sounds/Family feud-buzzer.wav";
function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
  
function Board ({current, answer}){
    const [xcount,setxcount]= useState(0)
    const [xdisplay, setXDisplay]= useState(<p></p>)
    const [display, setDisplay]=useState(current.answers.map((element) => {
        return(<Square a={element.a} score={element.points} index={current.answers.indexOf(element)}/>)
    }))
    const click = (event)=>{
        new Audio(sound).play()
        switch (xcount){
            case 0:
                setXDisplay(<img className="xs" src={x}/>)
                setxcount(xcount+1);
                break;
            case 1:
                setXDisplay(<div><img className="xs" src={x}/><img className="xs2" src={x}/></div>)
                setxcount(xcount+1);
                break;
            case 2:
                setXDisplay(<div><img className="xs" src={x}/><img className="xs2" src={x}/><img className="xs3" src={x}/></div>)
                setxcount(0);
                break;

        }
        sleep(2000).then(() => { setXDisplay() });
    }
    document.addEventListener('keydown', function(event) {
        if(event.key == "x"){
        new Audio(sound).play()
        switch (xcount){
            case 0:
                setXDisplay(<img className="xs" src={x}/>)
                setxcount(xcount+1);
                break;
            case 1:
                setXDisplay(<div><img className="xs" src={x}/><img className="xs2" src={x}/></div>)
                setxcount(xcount+1);
                break;
            case 2:
                setXDisplay(<div><img className="xs" src={x}/><img className="xs2" src={x}/><img className="xs3" src={x}/></div>)
                setxcount(0);
                break;

        }
        sleep(2000).then(() => { setXDisplay() });
          }});
    useEffect(()=>{
        setDisplay(current.answers.map((element) => {
            return(<Square a={element.a} score={element.points} index={current.answers.indexOf(element)}/>)
        }))
    },[current])

    return(<div className="bg">
        <div className="b">
        {xdisplay}
        {display}
        </div>
        <div className="x" onClick={click}><p></p></div>
    </div>)
}

export default Board;