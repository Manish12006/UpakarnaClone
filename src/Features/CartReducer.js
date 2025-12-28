const CartReducer = (state, action) => {
    let updatedCart;

    switch (action.type) {
        case 'Add': {
            const existingItem = state.cart.find(item => item.id === action.product.id);
            if (existingItem) {
                updatedCart = state.cart.map(item =>
                    item.id === action.product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            } else {
                updatedCart = [...state.cart, { ...action.product, quantity: 1 }];
            }
            localStorage.setItem("cart", JSON.stringify(updatedCart)); 
            return { ...state, cart: updatedCart };
        }

        case 'Increase': {
            updatedCart = state.cart.map(item =>
                item.id === action.id ? { ...item, quantity: item.quantity + 1 } : item
            );
            localStorage.setItem("cart", JSON.stringify(updatedCart)); 
            return { ...state, cart: updatedCart };
        }

        case 'Decrease': {
            updatedCart = state.cart.map(item =>
                item.id === action.id && item.quantity > 1
                    ? { ...item, quantity: item.quantity - 1 }
                    : item
            );
            localStorage.setItem("cart", JSON.stringify(updatedCart)); 
            return { ...state, cart: updatedCart };
        }

        case 'Remove': {
            updatedCart = state.cart.filter(item => item.id !== action.id);
            if (updatedCart.length === 0) {
                localStorage.removeItem("cart"); 
            } else {
                localStorage.setItem("cart", JSON.stringify(updatedCart)); 
            }
            return { ...state, cart: updatedCart };
        }

        case 'ClearCart': {
            localStorage.removeItem("cart"); 
            return { cart: [] };
        }

        default:
            return state;
    }
};

export default CartReducer;
