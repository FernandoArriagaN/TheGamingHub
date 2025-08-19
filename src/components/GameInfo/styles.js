import styled from "styled-components";


const GameContainer = styled.section `
    display: flex;
    flex-direction: column;
    flex-wrap: wrap;
    color: ${props => props.theme.colors.secondaryColor };
`


const InfoContainer = styled.article `
    display: flex;
    flex-direction: column;
    flex-wrap: wrap;
    margin-left: 30px;
    
`


const AbutGame = styled.p `
    margin: 40px 50px;
    font-size: 25px;
    margin-top: -15px;
 `


const RatingText = styled.p `
    margin-left: 30px;

`

const RelaseText = styled.p `
    color: #fff;
    margin-left: 30px;
`

const GameVideo = styled.video `
    width: 900px;
`

const TitleAbout = styled.p `
    margin-top: 60px;
    font-size: 40px;
    margin-left: 30px;
`

const DetailsContainer = styled.article `

 
`

const TitleGame = styled.h1  `
    margin-top: 60px;
    font-size: 65px;
    margin-left: 30px;
    color: ${props => props.theme.colors.primaryColor };


`

const PlataformsCont = styled.p `
    margin-top: 60px;
    font-size: 20px;
    margin-left: 30px;
`

export {
    GameContainer,
    InfoContainer,
    RelaseText,
    RatingText,
    AbutGame,
    GameVideo,
    TitleAbout,
    DetailsContainer,
    TitleGame,
    PlataformsCont
}