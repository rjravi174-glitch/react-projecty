import { useState } from "react";
import Navbar from "./Component/Navbar/Navbar";
import Home from "./Component/Home/Home";
import Category from "./Component/Category/Category";
import Values from "./Component/Values/Values";
import Products from "./Component/Products/Products";
import Discount from "./Component/Discount/Discount";
import Process from "./Component/Process/Process";
import Testimonials from "./Component/Testimonials/Testimonials";
import Footer from "./Component/Footer/Footer";

const App = () => {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (product) => {
    setCartItems((prevItems) => [
      ...prevItems,
      {
        ...product,
        cartId: `${product.id}-${Date.now()}-${Math.random()}`,
      },
    ]);
  };

  const removeFromCart = (cartId) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.cartId !== cartId));
  };

  return (
    <div>
      <Navbar cartItems={cartItems} onRemoveFromCart={removeFromCart} />
      <Home />
      <Category />
      <Values />
      <Products onAddToCart={addToCart} />
      <Discount />
      <Process />
      <Testimonials />
      <Footer />
    </div>
  );
};

export default App;
