import { fireEvent, render, screen } from "@testing-library/react";
import { ThemeProvider } from "styled-components";
import Theme from "../../theme";
import GameCard from "../SpecialOffers/GameCard";

    jest.mock("gsap", () => ({
    to: jest.fn(),
    set: jest.fn(),
    }));

    const mockGame = {
    id: 1,
    name: "Gears of War",
    background_image: "http://imagen.com/image.jpg", 
    released: "2024-05-15",
    platforms: [
        { platform: { name: "pc" } },
        { platform: { name: "xbox" } },
        { platform: { name: "playstation" } },
    ],
    };

    const mockPrice = "";
    const mockOnAddToCart = jest.fn();
    const mockOnClick = jest.fn();

        const renderGameCard = (gameProps = {}, price = mockPrice) => {
        const game = { ...mockGame, ...gameProps };

        return render(
            <ThemeProvider theme={Theme}>
            <GameCard
                game={game}
                price={price !== undefined ? price: mockPrice}
                onAddToCart={mockOnAddToCart}
                onClick={mockOnClick}
            />
            </ThemeProvider>
        );
        };

    describe("GameCard Component", () => {
        it("should render Card", () => {
            renderGameCard();
            expect(screen.getByText("Gears of War")).toBeInTheDocument();
        });

        it("should render game info", () => {
            renderGameCard({ name: "Test Game" });
            expect(screen.getByText("Test Game")).toBeInTheDocument();
        });

        it("sould handle missing price", () => {
            renderGameCard({}, undefined);
            expect(screen.getByText("sin precio")).toBeInTheDocument();
        })


        it("should handle mouse events", () => {
            renderGameCard();
           const addButton = screen.getByRole("button", {name: /A d d G a m e/})
            fireEvent.mouseEnter(addButton);
            fireEvent.mouseLeave(addButton);
            expect(addButton).toBeInTheDocument();
        } )



        it("should render background image", () => {
            renderGameCard();
            
            const article = screen.getByTestId("game-card-article");

            expect(article).toHaveStyle(` background-image: url(http://imagen.com/image.jpg);`)
        })


        it("should handle mouse envents in card", () => {
            const {container} = renderGameCard();
            const GameInfo = container.querySelector('[style*="background"]');

            fireEvent.mouseMove(GameInfo, { clientX: 100, clientY: 100});
            fireEvent.mouseLeave(GameInfo);

            expect(screen.getByText("Gears of War")).toBeInTheDocument();
        })
    });
