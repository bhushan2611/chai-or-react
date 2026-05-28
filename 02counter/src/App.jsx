import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'


function App() {
  let [counter, setCounter] = useState(1)
  // let counter = 2
  const addValue = () =>{
    console.log("value added",counter)
    if (counter<20){
      counter = counter + 1
      setCounter(counter)
    }
  }
  const removeValue = () =>{
    if (counter>0){
      counter = counter - 1
      setCounter(counter)
    }
  }

  return (
    <>
      <h1>start hooks</h1>
      <h2>counter : {counter}</h2>
      <button
      onClick={addValue}
      >add value {counter}</button>
      <br/>
      <button
      onClick={removeValue}
      >remove value {counter}</button>
      <p>footer: {counter}</p>
    </>
  )
}

export default App
