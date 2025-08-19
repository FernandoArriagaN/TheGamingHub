import styled from "styled-components";



const GameCardContainer = styled.section `
    margin-bottom: 35px;  

    
`
const GameInfo = styled.article `
  border-radius: 20px;
  color: ${props => props.theme.colors.secondaryColor};
  padding: 1rem;
  text-align: center;
  transform-style: preserve-3d;
  will-change: transform;
  background-size: cover;
  background-position: 50% 50%;
  background-repeat: no-repeat;
  width: 300px;
  min-width: 300px;
  height: 400px;

  &::before {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(to bottom, rgba(0, 0, 0, 0.7), transparent);
  z-index: 1;
}


   * {
    position: relative;
    z-index: 2;
  }
  &:hover {
    box-shadow: inset 0 20px 40px ${({theme}) => theme.colors.acentColor}
  }

   
`

const GameTitle = styled.h1 `
    font-size: 1rem;
    margin-top: 0.5rem;
`

const GamePlatafomrs = styled.p ` 
    font-size: 0.875rem;
    
`

const GameRelased = styled.p ` 
    font-size: 0.875rem;
    
`
const AddCart = styled.button `
  margin-bottom: 25px;
    
  height: 35px;
  width: 120px;
  font-size: 2.5vh;
  font-weight: bolder;
  color: ${props => props.theme.colors.acentColor};
  background: rgba(126, 5, 126, 0.27);
  border-radius: 16px;
  box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(11.3px);
  border: 3px solid rgba(179, 179, 179, 0.493);
  align-items: center;
  cursor: pointer;
  transition: ease-out 0.8s;

  &:hover {
    transition: ease-in 0.2s;
    color:${props => props.theme.colors.primaryColor};
    scale: 1.1;
    background-color: transparent;
    border: 1.5px solid #fff;
  }

`

const PriceCont = styled.p `

`



export {
    GameCardContainer,
    GameInfo,
    GameRelased,
    GamePlatafomrs,
    GameTitle,
    AddCart,
    PriceCont

}