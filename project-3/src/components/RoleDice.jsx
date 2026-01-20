import React, { useState } from 'react'
import styled from 'styled-components'

const RoleDice = ({roleDice,CurrentDice}) => {
// const [CurrentDice, setCurrentDice] = useState(1);
// const genratedRandomNum=(min,max)=>{
//   return Math.floor(Math.random()*(max-min)+min);

// };
// const roleDice=()=>{
//   const randomNumber=genratedRandomNum(1,7)
//   setCurrentDice((prev)=> randomNumber)
// };


  return (
  <DiceContainer>
    <div className='dice' onClick={roleDice}>
     <img className='img' src={`/images/dice_${CurrentDice}.png`}></img>
    </div>
    <p>Click on dice to roll</p>

  </DiceContainer>
  )
}

export default RoleDice;

const DiceContainer=styled.div`
display:flex;
flex-direction:column;
margin-top:48px;
align-items:center;


.dice{
  cursor: pointer;
}

p{
  font-size:25px;
}
img{
  height:95px
}


`;