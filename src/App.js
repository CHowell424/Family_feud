import data from './questions.json';
import './App.css';
import { useEffect, useState } from 'react';
import Board from './components/board';
import { useParams } from 'react-router';

function App() {
  const {number} = useParams();
  const [current, setcurrent]=useState(data[number]);
  const [display, setDisplay] = useState(<div></div>)
  const click = (event)=>{
    event.preventDefault();
    setcurrent(data[data.indexOf(current)+1])
  }

  useEffect(()=>{
    setDisplay(<div></div>)
    setDisplay(<Board current={current} setcurrent={setcurrent}/>)
  },[current])
  return (
    <div className="App">
      {display}
    </div>
  );
}

export default App;
