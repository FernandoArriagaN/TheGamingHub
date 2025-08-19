import styled from "styled-components";

const OffersContainer = styled.section `
  
    margin: 20px;
    
`


const NewRelasesContainer = styled.article `

    margin-bottom: 50px;

`



const TopGamesContainer = styled.article `
       
     margin-bottom: 50px;
`
const TitleContainer = styled.h1 `
    color: ${props => props.theme.colors.secondaryColor};
`




const TitleTopContainer = styled.h1 `
    color: ${props => props.theme.colors.secondaryColor};
`

const CarrouselTopContainer = styled.article `
    display: flex;
    align-items: center;
`




const CarrouselRelasesContainer = styled.article `
    display: flex;
    align-items: center;
`

const ScrollButtonRelases = styled.button `
    border-radius: 50%;
    width: 50px;
    height: 50px;
    flex-shrink: 0;
    color: ${props => props.theme.colors.acentColor};
    border: 1px solid rgba(179, 179, 179, 0.493);
    background: rgba(126, 5, 126, 0.13);
    backdrop-filter: blur;
    cursor: pointer;
     transition: ease-out 0.8s;

        &:hover{  
        scale: 1.2;
        transition: ease-out 0.2s;
        }

`

const ScrollButtonTop = styled.button `
    border-radius: 50%;
    width: 50px;
    height: 50px;
    flex-shrink: 0;
    color: ${props => props.theme.colors.acentColor};
    border: 1px solid rgba(179, 179, 179, 0.493);
    background: rgba(126, 5, 126, 0.13);
    cursor: pointer;
     transition: ease-out 0.8s;

        &:hover{  
        scale: 1.2;
        transition: ease-out 0.2s;
        }
    

`


const CardContainer = styled.div `
    display: flex;
    gap: 2rem;
    overflow-x: auto;
    scroll-behavior: smooth;
    padding: 1rem 2rem;
    scrollbar-width: none;
    -ms-overflow-style: none;
    perspective: 1000px;
    height: 500px;
    align-items: center;
`



export {
    OffersContainer,
    NewRelasesContainer,
    TitleContainer,
    TitleTopContainer,
    CarrouselRelasesContainer,
    ScrollButtonRelases,
    ScrollButtonTop,
    CardContainer,
    TopGamesContainer,
    CarrouselTopContainer,
}