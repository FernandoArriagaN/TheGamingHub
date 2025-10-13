import styled from "styled-components";
import imgWelcome from "./img/welcomeWP.jpg"

import TheImg from "./img/xbox.png"
import GamingImg from "./img/pcgaming.png"
import HubImg from "./img/ps.png"


const WelcomeSectionContainer = styled.section`
    color: #fff;
    text-align: center;
    min-height: 600px;
    height: auto;
    padding: 25px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    overflow: hidden;
    box-sizing: border-box;

    @media (max-width: 1024px) {
        min-height: 500px;
        padding: 20px;
    }

    @media (max-width: 768px) {
        min-height: 400px;
        padding: 15px;
    }

    @media (max-width: 480px) {
        min-height: 350px;
        padding: 10px;
    }
`

const WelcomeText = styled.h2`
    margin: 0;
    font-size: 100px;
    color: ${props => props.theme.colors.acentColor};

    @media (max-width: 1024px) {
        font-size: 80px;
    }

    @media (max-width: 768px) {
        font-size: 60px;
    }

    @media (max-width: 480px) {
        font-size: 40px;
    }

    @media (max-width: 360px) {
        font-size: 32px;
    }
`


const StoreTitle = styled.h1`
    font-size: 2.5rem;

    @media (max-width: 768px) {
        font-size: 2rem;
    }

    @media (max-width: 480px) {
        font-size: 1.5rem;
    }
`


const InfoContainer = styled.article`
    margin: 20px 0;

    @media (max-width: 768px) {
        margin: 15px 0;
    }
`

const InfoText = styled.p`
    margin: 0;
    font-size: 50px;
    color: #000;

    @media (max-width: 1024px) {
        font-size: 40px;
    }

    @media (max-width: 768px) {
        font-size: 32px;
    }

    @media (max-width: 480px) {
        font-size: 24px;
        margin-bottom:25px
    }

    @media (max-width: 360px) {
        font-size: 20px;
    }
`



const ImageWelcomeContainer = styled.div`
    background-image: url(${imgWelcome});
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    width: 100%;
    height: 100%;
    min-height: 300px;

    @media (max-width: 768px) {
        background-size: cover;
        min-height: 250px;
    }

    @media (max-width: 480px) {
        min-height: 200px;
    }
`




const LogoContainer = styled.article`
    width: 100%;
    height: 40%;
    min-height: 150px;
    display: flex;
    justify-content: space-evenly;
    align-items: center;
    gap: 20px;
    padding: 20px 0;

    @media (max-width: 768px) {
        gap: 15px;
        min-height: 120px;
        padding: 15px 0;
    }

    @media (max-width: 480px) {
        gap: 10px;
        min-height: 100px;
        padding: 10px 0;
    }
`

const TheContainer = styled.span`
    background-image: url(${TheImg});
    padding: 25px 50px;
    background-size: contain;
    background-repeat: no-repeat;
    background-position: center;
    display: inline-block;
    position: relative;
    overflow: hidden;
    border-radius: 8px;

    @media (max-width: 1024px) {
        padding: 20px 40px;
    }

    @media (max-width: 768px) {
        padding: 15px 30px;
    }

    @media (max-width: 480px) {
        padding: 12px 25px;
    }
`

const GamingContainer = styled.span`
    background-image: url(${GamingImg});
    padding: 25px 90px;
    background-size: contain;
    background-repeat: no-repeat;
    background-position: center;
    display: inline-block;
    border-radius: 8px;

    @media (max-width: 1024px) {
        padding: 20px 70px;
    }

    @media (max-width: 768px) {
        padding: 15px 55px;
    }

    @media (max-width: 480px) {
        padding: 12px 40px;
    }
`

const HubContainer = styled.span`
    background-image: url(${HubImg});
    padding: 25px 50px;
    background-size: contain;
    background-repeat: no-repeat;
    background-position: center;
    display: inline-block;
    border-radius: 8px;

    @media (max-width: 1024px) {
        padding: 20px 40px;
    }

    @media (max-width: 768px) {
        padding: 15px 30px;
    }

    @media (max-width: 480px) {
        padding: 12px 25px;
    }
`

export {
    WelcomeSectionContainer,
    WelcomeText,
    StoreTitle,
    InfoContainer,
    InfoText,
    ImageWelcomeContainer,
    LogoContainer,
    TheContainer,
    GamingContainer,
    HubContainer
}