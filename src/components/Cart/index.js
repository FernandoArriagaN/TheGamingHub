import { useDispatch, useSelector } from "react-redux";
import { toggleCart,removeFromCart, updateQuantity } from "../../redux/slices/cartSlice";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { CartContainer, CartList, CloseButton, ContainerGames, DeleteButton, PlusButton, ProductImg, ProductName, RestButton, TitleCart } from "./styles";



const Cart = () => {
    const dispatch = useDispatch();
    const cartRef = useRef();

    const { items: cartItems, totalQuantity, totalPrice } = useSelector((state) => state.cart);

    useEffect(() => {
        gsap.fromTo(cartRef.current, { y: -50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, ease: 'power2.out' });
    }, []);

    return (
        <CartContainer ref={cartRef}>
            <CloseButton onClick={() => dispatch(toggleCart())}>X</CloseButton>
            <TitleCart> Carrito de Compras</TitleCart>

            <ContainerGames>
                {cartItems.length > 0 ? (
                cartItems.map((item) => (
                    <CartList key={item.id}>
                        <>
                        <ProductImg src={item.image} alt={item.name} width={50} />
                        </>
                            <ProductName>{item.name}</ProductName>
                            <p>Cantidad: <RestButton onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))}>  &lt; </RestButton>
                            {item.quantity}
                            <PlusButton onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))}> &gt; </PlusButton>
                        </p>
                            
                            <DeleteButton onClick={() => dispatch(removeFromCart(item.id))}/>
                                
                            
                    </CartList>
                    
                    ))
                ): (
                    <p>el carrito esta vacio</p>
                )}
                <p>total de juegos: {totalQuantity} </p>
                 <p>Precio total: ${totalPrice} </p>
            </ContainerGames>
        </CartContainer>
    );
};


export default Cart;