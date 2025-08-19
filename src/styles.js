import styled from "styled-components";

const CartNotification = styled.p `
  position: fixed;
  bottom: 20px;
  right: 20px;
  background-color: #4caf50;
  color: white;
  padding: 10px 15px;
  border-radius: 5px;
  box-shadow: 0px 2px 10px rgba(0,0,0,0.2);
  z-index: 100;
  font-weight: bold;
  opacity: 0; 
`;



export{
    CartNotification
}