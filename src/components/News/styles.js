import styled from "styled-components";

const NewsContainer = styled.section`
    display: flex;
    flex-direction: column;
    align-items: center;
    color: ${props => props.theme.colors.secondaryColor};
    padding: 0 20px;
`

const TitleNews = styled.h1`
    font-size: 2.5rem;
    text-align: center;
    margin: 20px 0;

    @media (max-width: 768px) {
        font-size: 2rem;
    }

    @media (max-width: 480px) {
        font-size: 1.5rem;
    }
`

const CardContainer = styled.article`
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 40px;
    margin: 40px 0;
    width: 100%;
    max-width: 1400px;

    @media (max-width: 768px) {
        gap: 20px;
        margin: 20px 0;
    }
`

const Card = styled.article`
    border: 1px solid #414141;
    display: flex;
    flex-direction: column;
    background-color: ${props => props.theme.colors.backgroundColor};
    flex: 1 1 calc(33.333% - 40px);
    min-width: 280px;
    max-width: 500px;

    @media (max-width: 1024px) {
        flex: 1 1 calc(50% - 40px);
    }

    @media (max-width: 768px) {
        flex: 1 1 100%;
        max-width: 100%;
    }
`

const CardImg = styled.img`
    width: 100%;
    height: auto;
    object-fit: cover;
    aspect-ratio: 16/9;
`

const TextCard = styled.p`
    word-wrap: break-word;
    overflow-wrap: break-word;
    margin: 20px;
    font-size: 1rem;
    line-height: 1.6;

    @media (max-width: 768px) {
        margin: 15px;
        font-size: 0.95rem;
    }

    @media (max-width: 480px) {
        margin: 12px;
        font-size: 0.9rem;
    }
`

const CardBody = styled.div`
    display: flex;
    flex-direction: column;
    flex: 1;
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