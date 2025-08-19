import styled from "styled-components";


const NewsContainer = styled.section `
    display: flex;
    flex-direction: column;
    align-items: center;
    color: ${props => props.theme.colors.secondaryColor};
`

const TitleNews = styled.h1 `

`

const CardContainer = styled.article `
    display: flex;
    margin: 40px;


`

const Card = styled.article `
    border: 1px solid #414141;
    display: flex;
    flex-direction: column;
    background-color: ${props => props.theme.colors.backgroundColor};


`

const CardImg = styled.img `
    width: 500px;
    height: auto;

`

const TextCard = styled.p `
    word-wrap: break-word; /* rompe palabras largas */
    overflow-wrap: break-word; /* compatibilidad */
    margin: 20px;

`

const CardBody = styled.div `
 
`


export { 
    CardBody,
    Card,
    CardContainer,
    CardImg,
    TextCard,
    TitleNews,
    NewsContainer
}