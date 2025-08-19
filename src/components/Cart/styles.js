import styled from "styled-components";
import DeleteImg from "./img/delete.svg"


const CartContainer = styled.section `

    padding: 1rem;
    position: absolute;
    top: 100px;
    right: 0;
    z-index: 9999;
    background: rgba(126, 5, 126, 0.27);
    border-radius: 16px;
    box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1);
    backdrop-filter: blur(11.3px);
    border: 3px solid rgba(179, 179, 179, 0.493);
    text-align: center;
    margin: 2%;
    color: ${props => props.theme.colors.acentColor} ;



`


const ProductImg = styled.img `

`

const ProductName = styled.p `

`

const DeleteButton = styled.button `
    background-image: url(${DeleteImg});
    background-size: contain;
    background-repeat: no-repeat;
    background-position: center;
    background-color: transparent;
    width: 30px;
    height: 30px;
    border: none;
    cursor: pointer;
    

`

const CloseButton = styled.button `

`

const TitleCart = styled.h1 `

`

const ContainerGames = styled.article `
display: flex;
flex-direction: column-reverse

`

const CartList = styled.ul `
    
    padding: 0px;
`
const RestButton = styled.button `
    border-radius: 50%;
    background-color: transparent;
    border: none;
    font-size: 20px;
    color: ${props => props.theme.colors.backgroundColor}; 
    transition: all 1.5s ease;
    margin: 13px;

    &:hover {
     transition: all 0.5s ease;
        scale: 1.2;
        color: ${props => props.theme.colors.primaryColor}; 
    }
`




    
const PlusButton = styled.button `
    border-radius: 50%;
    background-color: transparent;
    border: none;
    font-size: 20px;
    color: ${props => props.theme.colors.backgroundColor}; 
    margin: 13px;

    transition: all 1.5s ease;

    &:hover {
     transition: all 0.5s ease;
        scale: 1.2;
        color: ${props => props.theme.colors.primaryColor}; 
    }
`

export {
    CartContainer,
    CloseButton,
    TitleCart,
    ContainerGames,
    CartList,
    ProductImg,
    ProductName,
    DeleteButton,
    PlusButton,
    RestButton


}