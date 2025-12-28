import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

const [counter,setCounter] = useState(1)

  const InCounter = () => {
  console.log("hello");
  setCounter(counter+1)
 }

 const DeCounter = () => {
  if(counter>0){
  setCounter(counter-1)}

 }

  return (
    <>
     <h1>counter value : {counter}</h1> 
     <button onClick={InCounter}>increase by 1</button> 
     <button onClick={DeCounter}>decrease by 1</button> 
    </>
  )
}

export default App
