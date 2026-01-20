import React, { useState } from 'react'
import styled from 'styled-components'

const NumberSelector = ({seterror,error,Selectednumbder,setSelectednumbder}) => {
const ArrayNumber=[1,2,3,4,5,6]
// const [Selectednumbder, setSelectednumbder] = useState()
// console.log(Selectednumbder)
const numberselectorHandler=()=>{
    setSelectednumbder(Value)
    seterror("")
}

  return (
  <NumberSelectorContainer>
    <p className='error'>{error}</p>
    <div className='flex'>
    {ArrayNumber.map((e,id)=>{
    return<Box isSelected={e==Selectednumbder}
     key={id} onClick={()=>{
            setSelectednumbder(e)
        }}>{e}</Box>

    })}
   

  </div>
  <p>Select Number</p>
  </NumberSelectorContainer>
  )
}

export default NumberSelector;

const NumberSelectorContainer=styled.div`
display:flex;
flex-direction:column;
align-items:end;


.flex{
    display:flex;
    gap:20px

}
p{
    font-size:24px;
    font-weight:500

}
.error{
  color:red;
}

`;



const Box=styled.div`
height:72px;
width:72px;
border:1px solid black;
display:grid;
place-items:center;
font-size:24px;
font-weight:500px;
background-color:${(props)=> (props.isSelected ? "black":"white")};
color:${(props)=> (!props.isSelected ? "black":"white")};

`;