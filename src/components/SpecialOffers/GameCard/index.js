import { useEffect, useRef } from "react";
import { GameInfo, GamePlatafomrs, GameRelased, GameTitle, GameCardContainer, AddCart, PriceCont } from "./styles";
import gsap from "gsap";


const GameCard = ({ game, price, onAddToCart, onClick }) => {
    const backImage = game.background_image;
    const releaseYear = game.released ? new Date(game.released).getFullYear() : 'N/A';

    const cardRef = useRef();
    const textRef = useRef();

    useEffect(() => {
        if (!textRef.current) return;
        
        const text = textRef.current.textContent;
        textRef.current.innerHTML = '';

        [...text].forEach(char => {
            const span = document.createElement('span');
            span.className = 'char';
            span.textContent = char === ' ' ? '\u00A0' : char; 
            span.style.display = 'inline-block';
            textRef.current.appendChild(span);
        });
    }, []);

    
    const handleMouseMove = (e) => {
        const card = cardRef.current;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((x - centerX) / centerX) * 10;
        const rotateY = ((y - centerY) / centerY) * 10;

        gsap.to(card, {
            duration: 0.3,
            rotateX: -rotateX,
            rotateY: -rotateY,
            scale: 1.07,
            ease: "power3.out",
            transformPerspective: 1000,
            transformOrigin: "center",
        });
    };

    const handleMouseLeave = () => {
        const card = cardRef.current;

        gsap.to(card, {
            duration: 0.6,
            rotateX: 0,
            rotateY: 0,
            scale: 1,
            ease: "power3.out",
        });
    };

    const handleMouseEnterText = () => {
        if (!textRef.current) return;
        
        const chars = textRef.current.querySelectorAll('.char');
        gsap.to(chars, {
            duration: 0.5,
            y: -50,
            rotationX: 360,
            opacity: 0,
            stagger: 0.05,
            ease: "power2.in",
            onComplete: () => {
                gsap.set(chars, {y: 50, rotationX: 0});
                gsap.to(chars, {
                    duration: 0.5,
                    y: 0,
                    opacity: 1,
                    stagger: 0.005,
                    color: '#d8d6f2',
                    ease: "back.out(2)",
                });
            }
        });
    };

    const handleMouseLeaveText = () => {
        if (!textRef.current) return;
        
        const chars = textRef.current.querySelectorAll('.char');
        gsap.to(chars, {
            duration: 0.4,
            y: 50,
            rotationX: 360,
            opacity: 0,
            stagger: 0.05,
            ease: "power2.in",

            onComplete: () => {
                gsap.set(chars, {y: -30, rotation: 0});
                gsap.to(chars, {
                    duration: 0.5,
                    y: 0,
                    opacity: 1,
                    color: '#6c4fce',
                    stagger: 0.05,
                    ease: "back.out(2)",
                })
            } 
        });
    };

    return (
        <GameCardContainer>
            <AddCart 
            data-testid={`add-game-${game.id}`}
                ref={textRef}
                onMouseEnter={handleMouseEnterText}
                onMouseLeave={handleMouseLeaveText}
                style={{ cursor: 'pointer' }}
                onClick={() => onAddToCart({ ...game, price: price ?? null })}
            >
                Add Game
            </AddCart>
            
            <GameInfo 
                data-testid="game-card-article"
                style={{ backgroundImage: `url(${backImage})` }}
                ref={cardRef}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                onClick={onClick}
            > 
                <GameTitle key={game.id}>{game.name}</GameTitle>
                <GamePlatafomrs> 
                    {game.platforms
                        ?.filter(p => p && p.platform && p.platform.name)
                        .map((p, i) => (
                            <span key={i}>
                                {p.platform.name}
                                {i < game.platforms.length - 1 ? ', ' : ''}
                            </span>
                        ))}
                </GamePlatafomrs>
                <GameRelased>{releaseYear}</GameRelased>
                <PriceCont>{price || 'sin precio'}</PriceCont>
            </GameInfo>
        </GameCardContainer>
    );
};

export default GameCard;