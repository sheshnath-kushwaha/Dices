import React, { useState } from 'react'
import styled from"styled-components"
import StartGame from './components/StartGame'
import Gameplay from './components/Gameplay'

// const Button=styled.button` background-color:black;
// color:white;
// font-size:20px`;

const App = () => {

  const [isGameStarted, setisGameStarted] = useState(false)
  const  ToggleGamePlay=()=>{
    setisGameStarted((prev)=>!prev)

  } 
  return (
   <>

   {
    isGameStarted ? <Gameplay/> :<StartGame toggle={ToggleGamePlay}/> 
   }
   {/* <StartGame/> */}
{/* <Button>This is styled components button</Button> */}
   </>
  )
}

export default App