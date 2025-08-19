import gsap from "gsap";
import { GamingContainer, HubContainer, ImageWelcomeContainer, InfoContainer, InfoText, LogoContainer, StoreTitle, TheContainer, WelcomeSectionContainer, WelcomeText } from "./styles";
import { useEffect, useRef } from "react";


const WelcomeSection = () => {
    const refWelcomeText = useRef();
    const refInfoText = useRef();
    const refImageWelcome = useRef();
    const refTheContainer = useRef();
    const refGamingContainer = useRef();
    const refHubContainer = useRef();
    
    const hasAnimated = useRef(false);








     useEffect(() => {

        const ImageWelcomeContainer = refImageWelcome.current;

        gsap.fromTo(ImageWelcomeContainer, {backgroundSize: "160%"}, {
            backgroundSize: "110%",
            duration: 3,
            ease: "back.out(2.2) ",
            delay: 3.7,
        });


   

         gsap.fromTo(refTheContainer.current, {opacity: 0.1, scale: 0, backgroundSize: "150%",filter: "blur(25px)",}, 
        {
            opacity: 1,
            scale: 5,
            backgroundSize: "59%",
            filter: "blur(0px)",
            duration: 2.2,
            ease: "back.out(2.4) ",
            delay: 3.5,
            stagger: .5,
        });


          gsap.fromTo(refGamingContainer.current, {opacity: 0.1, scale: 0, backgroundSize: "110%",filter: "blur(25px)",}, 
        {
            opacity: 1,
            scale: 5,
            backgroundSize: "37%",
            filter: "blur(0px)",
            duration: 2.2,
            ease: "back.out(2.4) ",
            delay: 3.5,
            stagger: .5,
        });

  gsap.fromTo(refHubContainer.current, {opacity: 0.1, scale: 0, backgroundSize: "150%",filter: "blur(25px)",}, 
        {
            opacity: 1,
            scale: 4,
            backgroundSize: "79%",
            filter: "blur(0px)",
            duration: 2.2,
            ease: "back.out(2.4) ",
            delay: 3.5,
            stagger: .5,
        });

       



        const InfoText = refInfoText.current;
        const TextWelcome = refWelcomeText.current;
        
        if(hasAnimated.current) return;

        gsap.from(InfoText, {
        opacity: 0,
        y: 50,
        duration: 2.5,
        stagger: 0.3,
        delay: 3.5,
        ease: "power2.out",
        });


        gsap.from(TextWelcome, {
            opacity: 0,
            y: -50,
            duration: 2.5,
            stagger: 0.3,
            delay: 3.5,
            ease: "power2.out",

        })
    console.log("Animación montada");

        hasAnimated.current = true;
     }, []);




    
    
    
    return(

        <ImageWelcomeContainer ref={refImageWelcome}>

       
            
            <WelcomeSectionContainer >

                <WelcomeText ref={refWelcomeText}> Bienvenidos </WelcomeText>

                
             <LogoContainer >
                <TheContainer ref={refTheContainer}></TheContainer>
                <GamingContainer ref={refGamingContainer}></GamingContainer>
                <HubContainer ref={refHubContainer}></HubContainer>
            </LogoContainer>
            
                <InfoContainer >
                    <InfoText ref={refInfoText}>"Unete a nuestra comunidad de gamers y descubre los titulos que marcaran tu historia..."</InfoText>
                </InfoContainer>

            </WelcomeSectionContainer>

        </ImageWelcomeContainer>
 
    )
}


export default WelcomeSection;