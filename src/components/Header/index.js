import { useDispatch, useSelector } from 'react-redux';
import logoImg  from './img/thegaminghub.svg'
import { HeaderContainer, AppTitle, NavContainer, TitleImg, HomeIcon, CartIcon, SearchIcon, ImageMenu, MenuIconContainer, HiddenMenu, CartBadge } from './styles';
import { toggleMenu } from '../../redux/slices/menuSlice';
import { useEffect, useRef } from 'react';

import gsap from 'gsap';
import Cart from '../Cart';
import { toggleCart } from '../../redux/slices/cartSlice';
import { Link, useLocation } from 'react-router-dom';


import MenuImg from "./img/menu.svg";
import HomeImg from "./img/home.svg";
import SearchImg from "./img/search.svg";
import CartImg from "./img/shoppingBag.svg";



const Header = () => {
    const dispatch = useDispatch();
    const menuOpen = useSelector(state => state.menu.menuOpen);
    const menuRef = useRef();

    const cartOpen = useSelector(state => state.cart.cartOpen);
    const cartRef = useRef();

    const location = useLocation();
    const actualPath = location.pathname;
    const showHomeIcon = actualPath !== '/';
    const showSearchIcon = actualPath === '/' || actualPath.startsWith('GameDescription')
    
    useEffect(() => {
        if(menuOpen && menuRef.current) {
            gsap.fromTo( menuRef.current,
                {y:-20, opacity:0},
                {y: 0, opacity: 1, duration: 0.4, ease:'power2.out'}
            );
        } 

         if(cartOpen && cartRef.current) {
            gsap.fromTo( cartRef.current,
                {y:50, opacity:0.1},
                {y:0, opacity:0, }

            )
        }

    }, [menuOpen, cartOpen])


   

        const totalQuantity = useSelector((state) => state.cart.totalQuantity);
    

    return(
        <HeaderContainer>
            
            <MenuIconContainer>
                <ImageMenu src={MenuImg} alt='menuIcon'  onClick={() => dispatch(toggleMenu())}  />
            </MenuIconContainer>
            
            <AppTitle >
                <TitleImg alt="thegaminghub" src={logoImg} />
            </AppTitle>

            <NavContainer>

                {showHomeIcon && (
                    <Link to="/">
                    <HomeIcon alt="homeIcon" src={HomeImg}   />
                    </Link>
                )}
                <div 
                    style={{ position: 'relative', cursor: 'pointer' }} onClick={() => dispatch(toggleCart())}>
                <CartIcon 
                    src={CartImg} 
                    alt="iconCart">
                    </CartIcon>
                    {totalQuantity > 0 && (
                            <CartBadge>{totalQuantity} </CartBadge>
                        )}
                </div>
                {showSearchIcon && (
                    <Link to="SearchGames">
                    <SearchIcon src={SearchImg} alt="iconSearch"/>
                </Link>
                )}
                

            </NavContainer>
          

            {menuOpen && (
                <HiddenMenu ref={menuRef}>
                    <ul>
                        <li>Estrenos</li>
                        <li>Lo Más Vendido</li>
                        <li>Promos</li>
                        <li>Hot</li>
                    </ul>
                </HiddenMenu>
            )}

        </HeaderContainer>

    )


    
}
  

export default Header;