import { render } from "@testing-library/react"
import WelcomeSection from "../WelcomeSection"
import { ThemeProvider } from "styled-components"
import Theme from "../../theme"



describe('welcomer component', () => {
    it('should be render welcome section', () => {

        render(
            <ThemeProvider theme={Theme}>
                <WelcomeSection/>
            </ThemeProvider>
            )
    })
})