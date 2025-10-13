import styled from "styled-components";

const GameCardContainer = styled.section`
    margin-bottom: 35px;
    width: 100%;
    max-width: 300px;
    display: flex;
    flex-direction: column;
    align-items: center;

    @media (max-width: 768px) {
        margin-bottom: 25px;
        max-width: 100%;
    }

    @media (max-width: 480px) {
        margin-bottom: 20px;
    }
`

const GameInfo = styled.article`
    border-radius: 20px;
    color: ${props => props.theme.colors.secondaryColor};
    padding: 1rem;
    text-align: center;
    transform-style: preserve-3d;
    will-change: transform;
    background-size: cover;
    background-position: 50% 50%;
    background-repeat: no-repeat;
    width: 300px;
    min-width: 280px;
    max-width: 100%;
    height: 400px;
    box-sizing: border-box;
    position: relative;

    &::before {
        content: "";
        position: absolute;
        inset: 0;
        background: linear-gradient(to bottom, rgba(0, 0, 0, 0.7), transparent);
        z-index: 1;
        border-radius: 20px;
    }

    * {
        position: relative;
        z-index: 2;
    }

    &:hover {
        box-shadow: inset 0 20px 40px ${({theme}) => theme.colors.acentColor}
    }

    @media (max-width: 768px) {
        width: 100%;
        min-width: 250px;
        height: 380px;
    }

    @media (max-width: 480px) {
        min-width: 100%;
        height: 350px;
        padding: 0.875rem;
    }
`

const GameTitle = styled.h1`
    font-size: 1rem;
    margin-top: 0.5rem;
    word-wrap: break-word;
    overflow-wrap: break-word;

    @media (max-width: 768px) {
        font-size: 0.95rem;
    }

    @media (max-width: 480px) {
        font-size: 0.9rem;
    }
`

const GamePlatafomrs = styled.p`
    font-size: 0.875rem;
    word-wrap: break-word;
    overflow-wrap: break-word;

    @media (max-width: 768px) {
        font-size: 0.8125rem;
    }

    @media (max-width: 480px) {
        font-size: 0.75rem;
    }
`

const GameRelased = styled.p`
    font-size: 0.875rem;

    @media (max-width: 768px) {
        font-size: 0.8125rem;
    }

    @media (max-width: 480px) {
        font-size: 0.75rem;
    }
`

const AddCart = styled.button`
    margin-bottom: 25px;
    height: 35px;
    min-width: 120px;
    width: auto;
    max-width: 100%;
    padding: 0 15px;
    font-size: 14px;
    font-weight: bolder;
    color: ${props => props.theme.colors.acentColor};
    background: rgba(126, 5, 126, 0.27);
    border-radius: 16px;
    box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1);
    backdrop-filter: blur(11.3px);
    border: 3px solid rgba(179, 179, 179, 0.493);
    cursor: pointer;
    transition: ease-out 0.8s;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    box-sizing: border-box;

    &:hover {
        transition: ease-in 0.2s;
        color: ${props => props.theme.colors.primaryColor};
        scale: 1.1;
        background-color: transparent;
        border: 1.5px solid #fff;
    }

    @media (max-width: 768px) {
        font-size: 13px;
        height: 33px;
        min-width: 110px;
        padding: 0 12px;
        margin-bottom: 20px;
    }

    @media (max-width: 480px) {
        font-size: 12px;
        height: 32px;
        min-width: 100px;
        padding: 0 10px;
        margin-bottom: 15px;
    }

    @media (max-width: 360px) {
        font-size: 11px;
        height: 30px;
        min-width: 90px;
    }
`

const PriceCont = styled.p`
    font-size: 1rem;
    font-weight: bold;
    margin: 10px 0;

    @media (max-width: 768px) {
        font-size: 0.95rem;
    }

    @media (max-width: 480px) {
        font-size: 0.9rem;
    }
`

export {
    GameCardContainer,
    GameInfo,
    GameRelased,
    GamePlatafomrs,
    GameTitle,
    AddCart,
    PriceCont
}