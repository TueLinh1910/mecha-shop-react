import { createContext, useContext, useEffect, useState } from "react";

const CART_KEY = "mecha-hangar-cart";
const MAX_QUANTITY = 10;

const CartContext = createContext(null);

function loadCart() {
    try {
        const saved = localStorage.getItem(CART_KEY);
        return saved === null ? [] : JSON.parse(saved);
    } catch {
        return [];
    }
}

export function CartProvider({ children }) {
    const [cart, setCart] = useState(loadCart);

    useEffect(() => {
        localStorage.setItem(CART_KEY, JSON.stringify(cart));
    }, [cart]);

    function addToCart(productId, quantity) {
        setCart((current) => {
            const existing = current.find((item) => item.id === productId);
            if (existing === undefined) {
                return [...current, { id: productId, quantity }];
            }
            return current.map((item) =>
                item.id === productId
                    ? { ...item, quantity: Math.min(item.quantity + quantity, MAX_QUANTITY) }
                    : item
            );
        });
    }

    function changeQuantity(productId, amount) {
        setCart((current) =>
            current.map((item) => {
                if (item.id !== productId) {
                    return item;
                }
                const newQuantity = item.quantity + amount;
                if (newQuantity < 1 || newQuantity > MAX_QUANTITY) {
                    return item;
                }
                return { ...item, quantity: newQuantity };
            })
        );
    }

    function removeFromCart(productId) {
        setCart((current) => current.filter((item) => item.id !== productId));
    }

    function clearCart() {
        setCart([]);
    }

    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);

    const value = { cart, totalCount, addToCart, changeQuantity, removeFromCart, clearCart };

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
    return useContext(CartContext);
}