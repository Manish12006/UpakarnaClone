import React, { createContext, useReducer, useEffect } from 'react';
import CartReducer from './CartReducer';

// Create Context
export const CartContext = createContext();

// Load cart from local storage
const loadCartFromLocalStorage = () => {
    const cart = localStorage.getItem("cart");
    return cart ? JSON.parse(cart) : [];
};

// Initial state
const initialState = {
    cart: loadCartFromLocalStorage(),
};

// Context Provider Component
export const ContextProvider = ({ children }) => {
    const [state, dispatch] = useReducer(CartReducer, initialState);

    // Save cart to local storage or clear if empty
    useEffect(() => {
        if (state.cart.length === 0) {
            localStorage.removeItem("cart");  // ✅ Fully reset storage when empty
        } else {
            localStorage.setItem("cart", JSON.stringify(state.cart));
        }
    }, [state.cart]);

    return (
        <CartContext.Provider value={{ cart: state.cart, dispatch }}>
            {children}
        </CartContext.Provider>
    );
};
