import { ThemeProvider } from "styled-components"
import News from "../News"
import Theme from "../../theme"

const { render } = require("@testing-library/react")


describe('news componetn', () => {

    it('should render component', () => {
        render(
          <ThemeProvider theme={Theme}>
            <News />
          </ThemeProvider>
        
      )
    })
})