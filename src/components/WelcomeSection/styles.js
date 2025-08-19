import styled from "styled-components";
import imgWelcome from "./img/welcomeWP.jpg"

import TheImg from "./img/xbox.png"
import GamingImg from "./img/pcgaming.png"
import HubImg from "./img/ps.png"


const WelcomeSectionContainer = styled.section `
    color: #fff;
    text-align: center;
    height: 600px;
    padding: 25px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    overflow: hidden;
    box-sizing: border-box;
`

const WelcomeText = styled.h2 `
    margin: 0;
    font-size: 100px;
    color: ${props => props.theme.colors.acentColor};
`


const StoreTitle = styled.h1 `

`


const InfoContainer = styled.article `

`

const InfoText = styled.p `
    margin: 0;
    font-size: 50px;
    color: #000;
`



const ImageWelcomeContainer = styled.div `
    background-image: url(${imgWelcome});
    background-size: 100%;
    background-position: center;
    background-repeat: no-repeat;


  }
    
`




const LogoContainer = styled.article `
    width: 100%;
    height: 40%;
    display: flex;
    justify-content: center;
    align-items: center;
    justify-content: space-evenly;
  
`
const TheContainer = styled.span `
    background-image: url(${TheImg});
    padding: 25px 50px;
    background-size: cover;
    background-repeat: no-repeat;
    background-position: center;
    display: inline-block;
    position: relative;
    overflow: hidden;
    border-radius: 8px
   
    
}

`
const GamingContainer = styled.span `
    background-image: url(${GamingImg});
    padding: 25px 90px;
    background-size: cover;
    background-repeat: no-repeat;
    background-position: center;
   
}
`

const HubContainer = styled.span `
    background-image: url(${HubImg});
    padding: 25px 50px;
    background-size: cover;
    background-repeat: no-repeat;
    background-position: center;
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
