import React from 'react'
import styled from 'styled-components'
import { Button } from '../styled/Button';

const StartGame = ({toggle}) => {
  return (
    <Container>
       <div  className='image'>
         <img src='/images/dices.png'></img>
       </div>
        <div className='content'>
            <h1>Dice game</h1>
            <Button onClick={toggle}>Play now</Button>
            {/* <Button onCanPlay={toggle}>Play now</Button> */}
        </div>
    </Container>
  )
}

export default StartGame;

const Container=styled.div`
max-width:1180px;
display:flex;
align-items:center;
justify-content:center;
margin: 0 auto;


.content{
    h1{
        font-size:96px;
        white-space: nowrap;
    }
}




`;


// const Button=styled.button`
// color:white;
// padding:10px 20px;
// background-color:black;
// max-width:220px;
// border:none;
// border-radius:5px;
// font-size:16px;
//  transition: 0.4s ease-in;
//  cursor:pointer;
//  mar


// &:hover{
//     background-color:white;
//     border:1px solid black;
//     transition: 0.3s ease-in;
//     color:black;

// }
// `;
