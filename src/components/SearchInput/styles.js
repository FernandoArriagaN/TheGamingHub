import styled from "styled-components";


const InputContainer = styled.article `
    display: flex;
    flex-direction: column;
    flex-wrap: wrap;
    align-items: center;

`

const LabelInput = styled.input `
margin-bottom: 35px;

`

const ButtonInput = styled.button `
`

const SearchContainer = styled.section `
    margin: 30px;
    text-align: center;
    color: #fff;

`
const TitleContainer = styled.h1 `

`

const GamesContainer = styled.article `
    margin: 50px;
    display: grid;
    grid-template-columns:  auto auto auto;
    justify-content: space-around;
    
`






export {
    InputContainer,
    LabelInput,
    ButtonInput,
    SearchContainer,
    TitleContainer,
    GamesContainer,
    
}