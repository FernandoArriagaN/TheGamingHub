import { useLocation, useParams } from "react-router-dom";
import { AbutGame, GameContainer, GameVideo, InfoContainer, RatingText, RelaseText, TitleAbout, DetailsContainer, TitleGame, PlataformsCont } from "./styles";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { fetchGameDescription, fetchTrailers } from "../../redux/slices/gamesSlice";
import { GameTitle } from "../SpecialOffers/GameCard/styles";





const GameInfo = () => {
const {id} = useParams();
const location = useLocation();
const dispatch = useDispatch();

const gameFromSearch = location.state?.game;
const { topGames = [], newGames = [], specialOffersGames = [] } = useSelector(state => state.games);

const gameDetail = useSelector(state => state.games.details?.[id]);

const {gameList = [] } = useSelector(state => state.search)
const allGames = [
    ...topGames,
        ...newGames,
        ...specialOffersGames,
        ...gameList
]
const gameFound = gameFromSearch || allGames.find(g => g.id === Number(id));



const gameTrailer = useSelector(state => state.games.trailers?.[id] || []);
console.log("Trailers para este juego:", gameTrailer);
useEffect(() => {

    if(!gameDetail) {
        dispatch(fetchGameDescription(id));
    }

    if(!gameTrailer.length){
        dispatch(fetchTrailers(id));
    }
}, [id, dispatch, gameDetail, gameTrailer]);




    return (
        <GameContainer 
            data-testid="GameInfoDetails"
            style={{
                    backgroundImage:  `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,1)), url(${gameFound.background_image})`, 
                    backgroundSize: "cover",
                    backgroundPosition: "center"}} >
            <DetailsContainer>
                <TitleGame>{gameFound.name}</TitleGame>
            </DetailsContainer>
           
            <RatingText> Rating: {gameFound.rating} </RatingText>
            <RelaseText>Fecha de Lanzamiento: {gameFound.released} </RelaseText>
            <PlataformsCont>  Plataformas: {gameFound.platforms
                    ?.filter(p => p && p.platform && p.platform.name)
                    .map((p, i) => (
                        <span key={i}>
                        {p.platform.name}
                        {i < gameFound.platforms.length - 1 ? ', ' : ''}
                        </span>
                ))}
            </PlataformsCont>
            
            <InfoContainer>
                
                {gameFound ? (
                    <>
                        {gameTrailer.length > 0 && (
                            <GameVideo controls="true">
                                <source src={gameTrailer[0].data.max} type="video/mp4"/>
                            </GameVideo>
                        )}   
                        
                    </>
                ) : (
                    <p>Cargando información del juego...</p>
                )}
               
            </InfoContainer>
                <TitleAbout>About:</TitleAbout>
                {gameDetail && <AbutGame>{gameDetail.description_raw} </AbutGame>}
        </GameContainer>
    )
}

export default GameInfo;