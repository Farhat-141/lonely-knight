import React, { useEffect, useState } from 'react';
import ReactDOM from 'react-dom' 
import './App.css';
import Knight from './components/Knight';
import Square from './components/Square';
import Board from './components/Board';
import { observe, moveKnight } from './components/Game';

function App() {
  const [knightPosition, setKnightPosition] = useState([0,0])

  useEffect(()=>{
    observe((newPosition) =>{
      setKnightPosition(newPosition);
    })
  },[])

  return (
    <div className='App'>
      <Board knightPosition={knightPosition} onMoveKnight={moveKnight}/>
    </div>
  );
}

export default App;
