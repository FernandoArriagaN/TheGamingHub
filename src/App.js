import { ThemeProvider } from "styled-components";
import Header from "./components/Header";
import Preloader from "./components/Preloader";
import GlobalStyles from "./theme/GlobalStyles";
import Theme from "./theme";
import SearchInput from "./components/SearchInput";
import SpecialOffers from "./components/SpecialOffers";
import { Route, Routes, useLocation } from "react-router-dom";
import WelcomeSection from "./components/WelcomeSection";
import Footer from "./components/Footer";
import GameInfo from "./components/GameInfo";
import { useEffect, useState } from "react";
import News from "./components/News";
import { CartNotification } from "./styles";
import { useRef } from "react";
import { useSelector } from "react-redux";
import gsap from "gsap";
import Cart from "./components/Cart";




const App =() => {
  const location = useLocation();
  const[loading, setLoading] = useState(true);



  
const [showNotification, setShowNotification] = useState(false);
const notificationRef = useRef();
const totalQuantity = useSelector(state => state.cart.totalQuantity);
const prevQuantityRef = useRef(0);
const isCartOpen = useSelector(state => state.cart.cartOpen);



useEffect(()=> {
  if(totalQuantity > prevQuantityRef.current) {
    setShowNotification(true);
  }
  prevQuantityRef.current=totalQuantity;
}, [totalQuantity]);



useEffect(() => {
  if(showNotification && notificationRef.current){


    gsap.fromTo(
      notificationRef.current,
      {x: 50, opacity: 0},
      {x:0, opacity: 1, duration: 0.4, ease:"power2.out"}
    );

    const timer = setTimeout(() => {
      if(notificationRef.current) {

        gsap.to(notificationRef.current, {
          y:-50,
          opacity: 0,
          duration: 0.4,
          ease: "power2.in",
          onComplete: () => setShowNotification(false),
        });
      }
    }, 2000)
    return () => clearTimeout(timer);
  }
}, [showNotification]);
  


  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => setLoading (false), 2500);
    return() =>clearTimeout(timer);
  }, [location.pathname]);


  return (
    
    <ThemeProvider theme={Theme}>
      
      <GlobalStyles/>
      <Preloader show={loading} />
        <main>
          {showNotification && (
            <CartNotification ref={notificationRef}>Se agregó al carrito</CartNotification>
          )}
          
          <Header/>
          {isCartOpen && <Cart />}
          <Routes>
            <Route 
              path='/' 
              element= {
                <>
                  <WelcomeSection/>
                  <News/>
                  <SpecialOffers/>
                  
                  
                </>
              }>
            </Route>
              
            <Route
              path="game/:id"
              element={
                <GameInfo/>
              }>

              </Route>

              <Route
                path="SearchGames"
                element={
                  <SearchInput/>
                }></Route>
            </Routes>
         
          <Footer/>
          
        </main>
    </ThemeProvider>
  );
}

export default App;
