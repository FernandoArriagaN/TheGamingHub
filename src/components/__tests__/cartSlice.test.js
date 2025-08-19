
import { addToCart, removeFromCart, toggleCart, updateQuantity } from "../../redux/slices/cartSlice";
import reducer from "../../redux/slices/cartSlice";



describe('cart slice ', () => {

    it('should add new item to cart', () => {
        const initialState = {
            items: [],
            cartOpen: false,
            totalQuantity: 0,
            totalPrice: 0,
        };

        const newItem = {
            id: 1,
            name: "FIFA 20",
            price: 5.00,
            image: "fifa.jpg"
        }


        const action = { type: addToCart.type, payload: newItem};
        const state = reducer(initialState, action);
        
        
        expect(state.items.length).toBe(1);
        expect(state.items[0].totalPrice).toBe(5.00);
    
    })

    it('should be open car', () => {
        const initialState = {cartOpen: false};
        const state = reducer(initialState, {type: toggleCart.type});
        expect(state.cartOpen).toBe(true);
    })


    it('should update item quantity', () => {

        const initialState = {
            items: [{
                id: 1, name: "fifa", price: 5, quantity:1, totalPrice: 5, image: "fifa.jpg"}],
                totalQuantity: 1,
                totalPrice: 5,
        };

        const state = reducer(initialState, {type: updateQuantity.type, payload: {id:1, quantity: 3}});

        expect(state.items[0].quantity).toBe(3);
        expect(state.items[0].totalPrice).toBe(15);      
    })



    it('should remove item from the cart', () => {
        const initialState = {
            items: [{id: 1, name: "bioshok", price: 20, quantity: 2, totalPrice: 40, image: "bioshok.jpg"}],
            totalQuantity: 2,
            totalPrice: 40
        };

        const state = reducer(initialState, {type: removeFromCart.type, payload: 1});

        expect(state.items.length).toBe(0);
    })

    it('should be increase quantity', () => {
        const initialState = {
            items: [{id: 1, name: "tremors", price: 6, quantity: 1, totalPrice: 6, image: "temors.jpg"}],
            totalQuantity: 1,
            totalPrice: 6,
        };

        const newItem = {id: 1, name: "tremors", price: 6, quantity: 1, totalPrice: 6, image: "temors.jpg"};
        const state = reducer(initialState, {type: addToCart.type, payload: newItem});


        expect(state.items[0].quantity).toBe(2);
        expect(state.items[0].totalPrice).toBe(12);
    })
})