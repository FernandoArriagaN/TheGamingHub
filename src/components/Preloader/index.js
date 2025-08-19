import gsap from "gsap";
import { useEffect, useRef } from "react";
import { Column, ImgeLogo, LogoContainer, ScreenInitial, Wrapper } from "./styles";
import logo from '../Header/img/thegaminghub.svg'


const Preloader = ({show}) => {
    const columnRef = useRef([]);
    const imageRef = useRef(null);
    const screenRef = useRef(null);




useEffect(() => {
    if(!show) return;

    gsap.set([columnRef.current, imageRef.current, screenRef.current], {clearProps: "all"});
    
    gsap.to(screenRef.current, {
        opacity: 0,
        duration: 1,
        delay: 1,
        ease: 'power2.out',
        onComplete: () => {
            gsap.set(screenRef.current, {display: "none"});
        }
    })



    gsap.to(columnRef.current, {
        y: "0%",
        duration: 1.2,
        stagger: 0.1,
        ease: "power4.out",

        onStart: () => {
            gsap.fromTo(
                imageRef.current,
                { opacity: 0, scale: 200 },
                {
                    opacity: 1,
                    scale: 3,
                    duration: 2.1,
                    delay: 0.2,
                    ease: "power2.in",
                }
            );
        },

        onComplete: () => {
            gsap.to(columnRef.current, {
                y: "100%",
                duration: 1,
                stagger: 0.1,
                delay: 0.2,
                ease: "power4.in",

                onStart: () => {
                    gsap.to(imageRef.current, {
                        opacity: 0,
                        scale: 0.8,
                        duration: 1,
                        ease: "power4.in",
                    });
                },

                onComplete: () => {
                    gsap.set(columnRef.current, { display: "none" });
                    gsap.set(imageRef.current, { display: "none" });
                    document.body.style.overflow = "auto";
                },
            });
        },
    });
    }, [show]);

    return (
        <Wrapper 
            className="warpperTransition"
            data-testid="preloader-wrapper">
            <ScreenInitial ref={screenRef} />
            <LogoContainer>
                <ImgeLogo ref={imageRef} src={logo} alt="logo" />
            </LogoContainer>

            {[...Array(10)].map((_, i) => (
                <Column data-testid="column"  key={i} ref={(el) => (columnRef.current[i] = el)} />
            ))}
        </Wrapper>
    );
};

export default Preloader;
