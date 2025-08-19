import { render, screen } from "@testing-library/react"
import Preloader from "../Preloader"
import gsap from "gsap";


jest.mock("gsap", () => ({
    set: jest.fn(),
    to: jest.fn(),
    fromTo: jest.fn(),
}));

describe('preloader component', () => {



    it('should be render componetn', () => {
        render(
            <Preloader show={true}/>)
        expect(screen.getByTestId("preloader-wrapper")).toBeInTheDocument();
    })
    
    it('should be render logo', () => {
    render(
        <Preloader show={true}/>)
        expect(screen.getByAltText("logo")).toBeInTheDocument();
    });

    it('should be render 10 columns', () => {

        render(<Preloader show={true}/>) ;
            const columns = screen.getAllByTestId("column");
            expect(columns).toHaveLength(10);
    })

    it('sould run gsap animations', () => {
        render(<Preloader show={true}/>);
            expect(gsap.to).toHaveBeenCalled();
        
    })
    it('should not render when show is false', () => {
        render(<Preloader show={false}/>);
        expect(screen.queryByTestId("preloader")).not.toBeInTheDocument();
    })

    it('should not run animations when show is false', () => {
        render(<Preloader show={false}/>);
        expect(gsap.to).not.toHaveBeenCalled();
    });

   
});