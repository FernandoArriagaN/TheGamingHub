import { useEffect, useState } from "react";
import { fetchGames } from "../../redux/slices/searchSlice";
import { ButtonInput, GamesContainer, InputContainer, LabelInput, SearchContainer, TitleContainer } from "./styles";
import { useDispatch, useSelector } from "react-redux";
import GameCard from "../SpecialOffers/GameCard";
import { addToCart } from "../../redux/slices/cartSlice";
import { fethPriceGames } from "../../redux/slices/gamesSlice";
import { useNavigate } from "react-router-dom";




const SearchInput = () => {

  const [searchTerm, setSearchTerm] = useState('');
  const { items: cartItems } = useSelector(state => state.cart);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
    
      const handleSearch = () => {
        dispatch(fetchGames(searchTerm));
    }

  const gamesSelect = useSelector(state => state.search.gamesList)
  const priceGames = useSelector(state => state.games.priceGames)
    
useEffect(() => {
  if(Array.isArray(gamesSelect) && gamesSelect.length > 0) {
    const gameNames = gamesSelect.map(g =>g.name)
    dispatch(fethPriceGames(gameNames))
  }
}, [gamesSelect, dispatch])


    const handleAddCart = (game) => {
    const priceNumber = priceGames?.[game.name] ?? 0;
    const gameToAdd = {
      id: game.id,
      name: game.name,
      image: game.background_image,
      price: priceNumber ?? 0 
      
    }
    dispatch(addToCart(gameToAdd));
 

  const isInCart = cartItems.find(item => item.id === gameToAdd.id);
    if (!isInCart) {
    } else {
      console.log("ya está en carrito");
    }
  };

  
const handleDetailsGame = (game) => {
    navigate(`/game/${game.id}`, {state: {game}})
}


    return(
      <SearchContainer>

        <TitleContainer>Busqueda de videojuegos</TitleContainer> 
        
        <InputContainer>
          <LabelInput 
            onChange= {(e) => setSearchTerm(e.target.value)}
            placeholder="busqueda"
            value={searchTerm}
            />
          <ButtonInput onClick={handleSearch}> Buscar </ButtonInput>
        </InputContainer>

        <GamesContainer>
          {Array.isArray(gamesSelect) && gamesSelect.map((game) => (
            <GameCard
              key={game.id}
              game={game}
              price={priceGames?.[game.name] ?? null}
              onAddToCart={handleAddCart}
              onClick={() => handleDetailsGame(game)}
              isInCart={cartItems.some(item => item.id === game.id)}
          />

          ))}
        </GamesContainer>

      </SearchContainer>

    )
}


export default SearchInput;