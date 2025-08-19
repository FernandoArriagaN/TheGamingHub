import styled from "styled-components";

const FooterContainer = styled.footer `
    background: linear-gradient(0deg, rgb(108, 79, 206) 8.31%, rgba(0, 0, 0, 1) 88.22%);
    font-family: ${props => props.theme.fonts.pimaryFont};
    color: rgb(255, 255, 255);
    padding: 40px 22px;
    margin: 0px auto;
}

`

const CopyrigthCont = styled.div `
    font-size: 0.8rem;
    color: rgb(136, 136, 136);
    margin-top: 20px;
    text-align: center;
    padding-top: 20px;
    border-top: 1px solid rgb(51, 51, 51);
`
const FooterInfo = styled.article `
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    flex-wrap: wrap;
    gap: 20px;
`

const StoreContainer = styled.article `
    flex: 1 1 0%;
    padding-left: 20px;

`

const InfoCont = styled.div `
    flex: 3 1 0%;
    display: flex;
    justify-content: space-between;
    flex-wrap: wrap;
`

const SuscribeCont = styled.div `
  flex: 2 1 0%;


`

const SuscribeInfo = styled.div `

`

const FormTitle = styled.h3 `

    font-size: 1.2rem;
    margin-bottom: 20px;

    `

const FomrText = styled.p `
    margin-bottom: 20px;
    line-height: 1.5;
`

const SuscribeInput = styled.input `
padding: 10px;
    margin-right: 10px;
    border-radius: 5px;
    border: 1px solid rgb(51, 51, 51);
    color: rgb(0, 0, 0);
    width: 70%;
    margin-bottom: 10px;
`

const SuscribeButton = styled.button `
    padding: 10px 20px;
    background-color: rgb(0, 170, 255);
    color: rgb(255, 255, 255);
    border: 2px solid transparent;
    border-radius: 5px;
    cursor: pointer;
    transition: 0.7s;
`

const FormCont = styled.div ``


const RedesCont = styled.div `
    display: flex;
    justify-content: left;
    margin-top: 20px; 
`

const Icons = styled.a `
    color: rgb(255, 255, 255);
    margin: 0px 10px;
    font-size: 1.5rem;
    transition: 0.7s;

    &:hover {
        scale: 1.2;
          color: ${props => props.theme.colors.primaryColor};
    }
`


const SuportContainer = styled.article `
    flex: 1 1 0%;
    padding-left: 20px;
`


const AboutUsContainer = styled.article `
    flex: 1 1 0%;
    padding-left: 20px;
`

const TitleStore = styled.h3 `
    font-size: 1rem;
    font-weight: bold;
    margin-bottom: 20px;
    text-transform: uppercase;
    letter-spacing: 1.5px;


`


const TextContact = styled.a  `
    color: rgb(206, 204, 204);
    text-decoration: none;
    margin-bottom: 10px;
    display: block;
    font-size: 0.9rem;
    transition: 0.2s;
    cursor: pointer;
    transition: 0.7s;


    &:hover {
        scale: 1.1;
        color: ${props => props.theme.colors.primaryColor};
    }
`
export {
    FooterContainer,
    CopyrigthCont,
    FooterInfo,
    StoreContainer,
    InfoCont, 
    SuscribeCont,
    SuscribeInfo,
    FormTitle,
    FomrText,
    SuscribeInput,
    SuscribeButton,
    FormCont,
    RedesCont,
    Icons, 
    SuportContainer, 
    AboutUsContainer,
    TitleStore,
    TextContact

}



