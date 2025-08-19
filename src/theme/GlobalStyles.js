import { createGlobalStyle } from "styled-components";
import bgWallpapper from "../assets/abstract.png"

const GlobalStyles = createGlobalStyle ` 

    body {
        background-image: url(${bgWallpapper});
        font-family: ${props => props.theme.fonts.pimaryFont};
        margin: 0px;
    }


`


export default GlobalStyles;