import React from 'react'
import styled from 'styled-components';

const Rules = () => {
  return (
   <RulesContainer>
    <h1>How to play dice game</h1>
    <div className='text'>
        <p>Selected any number</p>
        <p>click on dice img</p>
        <p>
            after click on dice if selected number   is equal to dice number you will get same point a dic("")
        </p>

    </div>
   </RulesContainer>
  )
}

export default Rules;

const RulesContainer=styled.div`
max-width:800px;
margin: 0 auto;
border-radius:10px;
margin-top:10px;

background-color:#fbf1f1;
padding:20px;

h1{
    text-align:center;
}

.text{
    margin-top:24px;
    font-size:20px
}
`;