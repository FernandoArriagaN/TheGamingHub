import styled from "styled-components";


const InputContainer = styled.article`
    display: flex;
    flex-direction: column;
    flex-wrap: wrap;
    align-items: center;
    padding: 0 20px;
    box-sizing: border-box;
    gap: 15px;

    @media (max-width: 480px) {
        padding: 0 10px;
        gap: 10px;
    }
`

const LabelInput = styled.input`
    margin-bottom: 35px;
    padding: 12px 20px;
    font-size: 16px;
    width: 100%;
    max-width: 500px;
    border-radius: 8px;
    border: 1px solid #414141;
    box-sizing: border-box;

    @media (max-width: 768px) {
        max-width: 400px;
        padding: 10px 16px;
        font-size: 15px;
        margin-bottom: 25px;
    }

    @media (max-width: 480px) {
        max-width: 100%;
        padding: 10px 14px;
        font-size: 14px;
        margin-bottom: 20px;
    }
`

const ButtonInput = styled.button`
    padding: 12px 30px;
    font-size: 16px;
    border-radius: 8px;
    cursor: pointer;
    border: none;
    background-color: ${props => props.theme?.colors?.primaryColor || '#007bff'};
    color: #fff;
    transition: all 0.3s ease;
    min-width: 120px;

    &:hover {
        opacity: 0.9;
        transform: translateY(-2px);
    }

    &:active {
        transform: translateY(0);
    }

    @media (max-width: 768px) {
        padding: 10px 25px;
        font-size: 15px;
        min-width: 100px;
    }

    @media (max-width: 480px) {
        padding: 10px 20px;
        font-size: 14px;
        width: 100%;
        max-width: 300px;
    }
`

const SearchContainer = styled.section`
    margin: 30px;
    text-align: center;
    color: #fff;
    padding: 20px;
    box-sizing: border-box;

    @media (max-width: 768px) {
        margin: 20px;
        padding: 15px;
    }

    @media (max-width: 480px) {
        margin: 15px;
        padding: 10px;
    }
`

const TitleContainer = styled.h1`
    font-size: 3rem;
    margin-bottom: 30px;

    @media (max-width: 1024px) {
        font-size: 2.5rem;
        margin-bottom: 25px;
    }

    @media (max-width: 768px) {
        font-size: 2rem;
        margin-bottom: 20px;
    }

    @media (max-width: 480px) {
        font-size: 1.75rem;
        margin-bottom: 15px;
    }
`

const GamesContainer = styled.article`
    margin: 50px;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 30px;
    justify-items: center;

    @media (max-width: 1200px) {
        grid-template-columns: repeat(2, 1fr);
        margin: 40px;
        gap: 25px;
    }

    @media (max-width: 768px) {
        grid-template-columns: repeat(2, 1fr);
        margin: 30px;
        gap: 20px;
    }

    @media (max-width: 600px) {
        grid-template-columns: 1fr;
        margin: 20px;
        gap: 20px;
    }

    @media (max-width: 480px) {
        margin: 15px;
        gap: 15px;
    }
`

export {
    InputContainer,
    LabelInput,
    ButtonInput,
    SearchContainer,
    TitleContainer,
    GamesContainer,
}