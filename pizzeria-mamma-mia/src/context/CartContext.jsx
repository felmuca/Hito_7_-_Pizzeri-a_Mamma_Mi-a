import { createContext, useState } from 'react';

export const CartContext = createContext();

const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  const addPizza = (pizza) => {
    const pizzaExists = cart.find((item) => item.id === pizza.id);

    if (pizzaExists) {
      const updatedCart = cart.map((item) =>
        item.id === pizza.id ? { ...item, count: item.count + 1 } : item
      );

      setCart(updatedCart);
      return;
    }

    const newPizza = {
      id: pizza.id,
      name: pizza.name,
      price: pizza.price,
      img: pizza.img,
      count: 1,
    };

    setCart([...cart, newPizza]);
  };

  const increasePizza = (id) => {
    const updatedCart = cart.map((pizza) =>
      pizza.id === id ? { ...pizza, count: pizza.count + 1 } : pizza
    );

    setCart(updatedCart);
  };

  const decreasePizza = (id) => {
    const updatedCart = cart
      .map((pizza) =>
        pizza.id === id ? { ...pizza, count: pizza.count - 1 } : pizza
      )
      .filter((pizza) => pizza.count > 0);

    setCart(updatedCart);
  };

  const removePizza = (id) => {
    const updatedCart = cart.filter((pizza) => pizza.id !== id);
    setCart(updatedCart);
  };

  const total = cart.reduce((acc, pizza) => {
    return acc + pizza.price * pizza.count;
  }, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        total,
        addPizza,
        increasePizza,
        decreasePizza,
        removePizza,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export default CartProvider;