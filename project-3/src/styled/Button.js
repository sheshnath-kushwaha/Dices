import styled from "styled-components";

export const Button=styled.button`
color:white;
padding:10px 20px;
background-color:black;
max-width:220px;
border:none;
border-radius:5px;
font-size:16px;
 transition: 0.4s ease-in;
 cursor:pointer;
 mar


&:hover{
    background-color:white;
    border:1px solid black;
    transition: 0.3s ease-in;
    color:black;

}
`;

export const OutlineButton=styled(Button)`
background-color:white;
border:1px solid black;
color:black;
color:black;

&:hover{
    background-color:black;
    border:1px solid transparent;
    /* transition: 0.3s ease-in; */
    color:white;
}


`;