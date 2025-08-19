import { useEffect, useRef} from "react";
import { useDispatch, useSelector } from "react-redux";
import GameCard from "./GameCard";
import { fetchNewGames, fetchTopGames, fethPriceGames } from "../../redux/slices/gamesSlice";
import { CardContainer, CarrouselRelasesContainer, TopGamesContainer, CarrouselTopContainer,NewRelasesContainer, OffersContainer, TitleContainer, TitleTopContainer, ScrollButtonRelases, ScrollButtonTop } from "./styles";
import { addToCart } from "../../redux/slices/cartSlice";
import { useNavigate } from "react-router-dom";


const SpecialOffers = () => {

    const dispatch = useDispatch();
    const NewRelasesRef = useRef(null);
    const topGamesRef = useRef(null);
    const navigate = useNavigate();

    const {
        topGames, 
        newGames, 
        topGamesStatus,
        newGamesStatus,
        priceGames,
        priceGamesStatus,
        error, } = useSelector((state) => state.games);
    
        const {items: cartItems } = useSelector((state) => state.cart)


        const handleAddCart = (game) => {
            const price = priceGames?.[game.name] ?? 0;
            const gameToAdd = {
                id: game.id,
                name: game.name,
                image: game.background_image,
                price
            };
              
              
           const isInCart = cartItems.find((item) => item.id === gameToAdd.id);

           if(!isInCart) {
            dispatch(addToCart(gameToAdd));
           } else {
                console.log("ya esta en carrito")
           }
        };


 useEffect(() => {
       if ((newGamesStatus === "succeeded" || topGamesStatus === "succeeded" ) && priceGamesStatus === "idle" ) {
        const names = [
            ...newGames.map(g => g.name),
            ...topGames.map(g => g.name)    ];
        
        dispatch(fethPriceGames(names));
    }
    
    if ( topGamesStatus === 'idle') {
        dispatch(fetchTopGames());
        
    }
    if (newGamesStatus === 'idle') {
        dispatch(fetchNewGames());
    }
 }, [newGamesStatus, priceGamesStatus, topGamesStatus, dispatch, topGames, newGames]);

    if(topGamesStatus === 'loading' || newGamesStatus === 'loading') {
        return <p>CRGANDO JUEGOS...</p>
    } 
    if (error) {
        return <p> {error}</p>
    }



    const ScrollArrowLeft = ({targetRef}) => {
        const handleScroll = () => {
            if(targetRef?.current) {
                targetRef.current.scrollBy({
                    left: -300,
                    behavior: 'smooth',
                });
            }
        };
        return (
        <>
        <ScrollButtonRelases onClick={handleScroll}>{'<'} </ScrollButtonRelases>
            <ScrollButtonTop onClick={handleScroll}>{'<'} </ScrollButtonTop>
        </>)
    };


    const ScrollArrowRight = ({targetRef}) => {
        const handleScroll = () => {
            if(targetRef?.current) {
                targetRef.current.scrollBy({
                    left: 300,
                    behavior: 'smooth',
                })
            }
        };

        return (
        <>
        <ScrollButtonRelases onClick={handleScroll}>{'>'} </ScrollButtonRelases>
            <ScrollButtonTop onClick={handleScroll}>{'>'} </ScrollButtonTop>
        </>)
    }       


const handleDetailsGame = (gameID) => {
    navigate(`game/${gameID}`)
}


    
    return (

        <OffersContainer>

            <NewRelasesContainer>
                <TitleContainer>New Releases</TitleContainer>
                <CarrouselRelasesContainer>
                    <ScrollArrowLeft targetRef={NewRelasesRef} />
                    <CardContainer ref={NewRelasesRef}>
                        {Array.isArray(newGames) && newGames.map((game) => (
                             <GameCard 
                                key={game.id} 
                                game={game}  
                                price={priceGames?.[game.name] ?? null}
                                onAddToCart={handleAddCart}
                                onClick={() => handleDetailsGame(game.id)}
                                isInCart={cartItems.some(item => item.id === game.id)} />
                        ))}
                    </CardContainer>
                    <ScrollArrowRight targetRef={NewRelasesRef} />
                </CarrouselRelasesContainer>
            </NewRelasesContainer>


            <TopGamesContainer>
                <TitleTopContainer>Top Of All Time</TitleTopContainer>
                <CarrouselTopContainer>
                    <ScrollArrowLeft  targetRef={topGamesRef} />
                    <CardContainer ref={topGamesRef}>
                        {Array.isArray(topGames) && topGames.map((game) => (
                             <GameCard 
                                key={game.id} 
                                game={game} 
                                price={priceGames?.[game.name] ?? null} 
                                onAddToCart={handleAddCart}
                                onClick={() => handleDetailsGame(game.id)}
                                isInCart={cartItems.some(item => item.id === game.id)}
                              />
                        ))}
                    </CardContainer>
                    <ScrollArrowRight targetRef={topGamesRef} />
                </CarrouselTopContainer>
            </TopGamesContainer>
       
        </OffersContainer>
    )
}


export default SpecialOffers;