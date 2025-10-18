import { useState } from 'react'
import './App.css'

function App() {
  let [counter, setCounter] = useState(0)

  const addValue =()=>{
    if(counter>=0 && counter<20){
    console.log("clicked",counter)
    setCounter(counter+1)
    }
  }
  const removeValue=()=>{
    if(counter>0){
    setCounter(counter-1)
    console.log("clicked",counter)
    }
  }
  return (
    <>
    <h1>Hello, I Am Sameer Saurabh Yadav</h1>
    <h2>This is my first React project</h2>
    <button 
    onClick={addValue}>Increase {counter} </button>
    <br />
    <button
    onClick={removeValue}
    >Decrease{counter}</button>
    </>
  )
}

export default App
