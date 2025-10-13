import styled from "styled-components";

const Wrapper = styled.section`
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    display: flex;
    z-index: 9999;
    pointer-events: none;
`;

const ScreenInitial = styled.div`
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    background-color: black;
    z-index: 9999;
    pointer-events: none;
`;

const Column = styled.div`
    flex: 1;
    background-color: black;
    transform: translateY(-100%);
`;

const LogoContainer = styled.article`
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    z-index: 10000;
    pointer-events: none;
    
    /* Responsivo: ajusta el padding en pantallas pequeñas */
    padding: 0 20px;
    
    @media (max-width: 768px) {
        padding: 0 15px;
    }
`;

const ImgeLogo = styled.img`
    width: 150px;
    height: auto;
    opacity: 0;
    display: block;
    
    /* Responsivo: escala el logo según el tamaño de pantalla */
    @media (max-width: 768px) {
        width: 100px;
    }
    
    @media (max-width: 480px) {
        width: 80px;
    }
    
    @media (min-width: 1200px) {
        width: 180px;
    }
`;

export {
    Wrapper,
    Column,
    ImgeLogo,
    LogoContainer,
    ScreenInitial
};