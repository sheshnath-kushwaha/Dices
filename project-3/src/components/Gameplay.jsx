import React from 'react'
import TotalScore from './TotalScore'
import NumberSelector from './NumberSelector'
import styled from 'styled-components'
import RoleDice from './RoleDice'
import { useState } from 'react'
import { Button, OutlineButton } from '../styled/Button'
import Rules from './Rules'
const Gameplay = () => {
  const [Selectednumbder, setSelectednumbder] = useState();
  const [CurrentDice, setCurrentDice] = useState(1);
  const [Score, setScore] = useState(0)
  const [error, seterror] = useState("")
  const [showrules, setshowrules] = useState(false)

const genratedRandomNum=(min,max)=>{
  return Math.floor(Math.random()*(max-min)+min);

};
const roleDice=()=>{
    if(!Selectednumbder){
      seterror("you have not selected any number");
           return;
    } 
    //  seterror(" ");





  const randomNumber=genratedRandomNum(1,7)
  setCurrentDice((prev)=> randomNumber);



  if(Selectednumbder==randomNumber){
    setScore((prev)=>prev +(randomNumber))
  }else{
    setScore((prev)=>prev-2);
  }

  setSelectednumbder('')
};

const resetScore=()=>{
  setScore(0);

};









  return (
<MainContainer>
    <div className='top_section'>
<TotalScore  Score={Score}/>
<NumberSelector error={error}
seterror={seterror}
  Selectednumbder={Selectednumbder}
setSelectednumbder={setSelectednumbder}/>
    </div>
    <RoleDice CurrentDice={CurrentDice}
    roleDice={roleDice}/> 
<div className='btns'>
<OutlineButton onClick={resetScore}>Reset Score</OutlineButton>
 <Button onClick={()=>setshowrules(prev=>!prev)}>{showrules ? "hide":"show"} Rules</Button>

</div>
{showrules && <Rules/>}

</MainContainer>
  )
}

export default Gameplay;

const MainContainer=styled.main`
padding:px;
.top_section{
    display:flex;
    justify-content:space-around;
    align-items:end;

}
.btns{
  display:flex;
  color:white;
  justify-content:center;
  align-items:center;
  flex-direction:column;
  gap:10px;
}




`;