
import './App.css';
import {useState,useRef} from 'react';

function App() {
  let [total,setTotal]=useState(0);
  let enteredValue=useRef(0);
  let [message,setMessage]=useState('');
  return (
    <div className='container'>
      <h1>Simplest Working Calculator</h1>
      <p>{total}</p>
      <br/>
      <input type='number' ref={enteredValue}/>
      <br/>
      <p>{message}</p>
      <br/>
      <button onClick={eventHandler}>add</button>
      <button onClick={eventHandler}>subtract</button>
      <button onClick={eventHandler}>multiply</button>
      <button onClick={eventHandler}>divide</button>
      <button onClick={eventHandler} className='reset'>reset input</button>
      <button onClick={eventHandler} className='reset'>reset result</button>
    </div>
  );
  function eventHandler(){
    
  }
}

export default App;
