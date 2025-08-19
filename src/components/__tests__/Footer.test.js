import { render, screen } from "@testing-library/react"
import Footer from "../Footer"
import { ThemeProvider } from "styled-components"
import Theme from "../../theme"

describe('footer component', () => {

    it('should render component footer', () => {

        render(
        <ThemeProvider theme={Theme}>
        <Footer/>
        </ThemeProvider>)
    })


    
})