import styled from "styled-components";


const HeaderContainer = styled.section `
    display: flex;
    background: linear-gradient(180deg, rgb(108, 79, 206) 8.31%, rgba(28, 34, 61, 1) 88.22%);
    font-family: ${props => props.theme.fonts.pimaryFont};
    color: ${props => props.theme.colors.primaryColor};
    padding: 20px;
    justify-content: space-between;
    align-items: flex-end;
    
`

const AppTitle = styled.article `
    width: 300px;
    display: flex;
    justify-content: center;
    
`

const MenuIconContainer = styled.article `
    width: 300px;
`
const ImageMenu = styled.img `
    width: 35px;
    cursor: pointer;

     transition: all 1.5s ease;
    
    &:hover {
    transition: all 0.5s ease;
        scale: 0.8;
    }
`



const TitleImg = styled.img `
    width: 250px;
`
const HomeIcon = styled.img `
    width: 35px;
    cursor: pointer;
    transition: all 1.5s ease;
    
    &:hover {
    transition: all 0.5s ease;
        scale: 0.8;
    }
`
const CartIcon = styled.img `
    width: 35px;
    cursor: pointer;

     transition: all 1.5s ease;
    
    &:hover {
    transition: all 0.5s ease;
        scale: 0.8;
    }
`
const SearchIcon = styled.img `
    width: 35px;
    cursor: pointer;

     transition: all 1.5s ease;
    
    &:hover {
    transition: all 0.5s ease;
        scale: 0.8;
    }
`



const NavContainer = styled.nav `
     width: 300px;
     display: flex;
     justify-content: space-around;
     align-items: center;
`






const HiddenMenu = styled.aside `
    background: ${props => props.theme.colors.backgroundColor};
    padding: 1rem;
    position: absolute;
    top: 100px;
    left: 0;
    border-radius: 7%;
    opacity: 0; 

`
const CartBadge = styled.div`

position: absolute;
  top: -5px;
  right: -5px;
  background-color: red;
  color: white;
  font-size: 12px;
  font-weight: bold;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export {
    HeaderContainer,
    AppTitle,
    TitleImg,
    NavContainer,
    SearchIcon,
    CartIcon,
    HomeIcon,
    MenuIconContainer,
    ImageMenu,
    HiddenMenu,
    CartBadge
    
    
}