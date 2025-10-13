import styled from "styled-components";


const GameContainer = styled.section`
    display: flex;
    flex-direction: column;
    flex-wrap: wrap;
    color: ${props => props.theme.colors.secondaryColor};
    padding: 0 20px;
    box-sizing: border-box;

    @media (max-width: 768px) {
        padding: 0 15px;
    }

    @media (max-width: 480px) {
        padding: 0 10px;
    }
`


const InfoContainer = styled.article`
    display: flex;
    flex-direction: column;
    flex-wrap: wrap;
    margin-left: 30px;

    @media (max-width: 768px) {
        margin-left: 20px;
    }

    @media (max-width: 480px) {
        margin-left: 10px;
    }
`


const AbutGame = styled.p`
    margin: 40px 50px;
    font-size: 25px;
    margin-top: -15px;
    line-height: 1.6;

    @media (max-width: 1024px) {
        margin: 30px 40px;
        font-size: 22px;
    }

    @media (max-width: 768px) {
        margin: 25px 30px;
        font-size: 20px;
    }

    @media (max-width: 480px) {
        margin: 20px 15px;
        font-size: 18px;
    }
`


const RatingText = styled.p`
    margin-left: 30px;
    font-size: 1rem;

    @media (max-width: 768px) {
        margin-left: 20px;
        font-size: 0.95rem;
    }

    @media (max-width: 480px) {
        margin-left: 10px;
        font-size: 0.9rem;
    }
`

const RelaseText = styled.p`
    color: #fff;
    margin-left: 30px;
    font-size: 1rem;

    @media (max-width: 768px) {
        margin-left: 20px;
        font-size: 0.95rem;
    }

    @media (max-width: 480px) {
        margin-left: 10px;
        font-size: 0.9rem;
    }
`

const GameVideo = styled.video`
    width: 900px;
    max-width: 100%;
    height: auto;
    margin: 0 auto;
    display: block;

    @media (max-width: 1024px) {
        width: 100%;
    }

    @media (max-width: 768px) {
        width: 100%;
    }

    @media (max-width: 480px) {
        width: 100%;
    }
`

const TitleAbout = styled.p`
    margin-top: 60px;
    font-size: 40px;
    margin-left: 30px;
    margin-bottom: 20px;

    @media (max-width: 1024px) {
        font-size: 36px;
        margin-top: 50px;
    }

    @media (max-width: 768px) {
        font-size: 32px;
        margin-top: 40px;
        margin-left: 20px;
    }

    @media (max-width: 480px) {
        font-size: 28px;
        margin-top: 30px;
        margin-left: 10px;
    }
`

const DetailsContainer = styled.article`
    width: 100%;
    box-sizing: border-box;
`

const TitleGame = styled.h1`
    margin-top: 60px;
    font-size: 65px;
    margin-left: 30px;
    color: ${props => props.theme.colors.primaryColor};
    line-height: 1.2;

    @media (max-width: 1024px) {
        font-size: 55px;
        margin-top: 50px;
    }

    @media (max-width: 768px) {
        font-size: 45px;
        margin-top: 40px;
        margin-left: 20px;
    }

    @media (max-width: 480px) {
        font-size: 35px;
        margin-top: 30px;
        margin-left: 10px;
    }

    @media (max-width: 360px) {
        font-size: 28px;
    }
`

const PlataformsCont = styled.p`
    margin-top: 60px;
    font-size: 20px;
    margin-left: 30px;

    @media (max-width: 1024px) {
        margin-top: 50px;
        font-size: 18px;
    }

    @media (max-width: 768px) {
        margin-top: 40px;
        font-size: 16px;
        margin-left: 20px;
    }

    @media (max-width: 480px) {
        margin-top: 30px;
        font-size: 15px;
        margin-left: 10px;
    }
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