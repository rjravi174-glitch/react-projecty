import { GoHeartFill } from "react-icons/go";
import { HiShoppingBag } from "react-icons/hi";
import { IoSearch } from "react-icons/io5";
import { TbMenu2, TbMenu3 } from "react-icons/tb";
import { useState } from "react";

const Navbar = ({ cartItems = [], onRemoveFromCart }) => {
  const [showMenu, setShowMenu] = useState(false);
  const [showCart, setShowCart] = useState(false);
  const cartCount = cartItems.length;
  const totalPrice = cartItems.reduce((total, item) => total + item.price, 0);

  const toggleMenu = () => {
    setShowMenu(!showMenu);
  };

  const toggleCart = () => {
    setShowCart(!showCart);
  };

  const closeMenu = () => {
    setShowMenu(false);
  };

  return (
    <header className="bg-white fixed top-0 right-0 left-0 z-50">
      <nav className="relative max-w-[1400px] mx-auto h-20 md:h-24 flex justify-between items-center px-4 sm:px-6 lg:px-8">
        {/* logo  */}
        <a href="#home" className="text-3xl font-bold shrink-0">
          Gr<span className="text-orange-500 uppercase">o</span>cify
        </a>

        {/* destop mein  */}
        <ul className="md:flex items-center gap-x-8 lg:gap-x-12 hidden">
          <li>
            <a href="#home" className="font-semibold tracking-wider text-orange-500">
              Home
            </a>
          </li>
          <li>
            <a href="#about" className="font-semibold tracking-wider text-zinc-800 hover:text-orange-500">
              About Us
            </a>
          </li>
          <li>
            <a href="#process" className="font-semibold tracking-wider text-zinc-800 hover:text-orange-500">
              Process
            </a>
          </li>
          <li>
            <a href="#contact" className="font-semibold tracking-wider text-zinc-800 hover:text-orange-500">
              Contact
            </a>
          </li>
        </ul>

        {/* nav action  */}
        <div className="flex items-center gap-x-4 lg:gap-x-5 min-w-0">
          {/* input field  */}
          <div className="hidden md:flex items-center w-[min(28vw,18rem)] lg:w-80 p-1 pl-3 border-2 border-orange-500 rounded-full">
            <input
              type="text"
              name="desktop-search"
              id="desktop-search"
              placeholder="Search..."
              autoComplete="off"
              className="min-w-0 flex-1 h-10 px-3 bg-transparent focus:outline-none"
            />

            <button className="bg-gradient-to-r from-orange-400 to-orange-500 text-white w-10 h-10 flex shrink-0 justify-center items-center rounded-full text-xl">
              <IoSearch />
            </button>
          </div>

          <a href="#" className="text-zinc-800 text-2xl shrink-0">
            <GoHeartFill />
          </a>
          <div className="relative shrink-0">
            <button type="button" onClick={toggleCart} className="relative text-zinc-800 text-2xl">
              <HiShoppingBag />
              {cartCount > 0 && (
                <span className="absolute -top-3 -right-3 min-w-5 h-5 px-1 flex items-center justify-center rounded-full bg-orange-500 text-white text-xs font-bold">
                  {cartCount}
                </span>
              )}
            </button>

            {showCart && (
              <div className="absolute right-0 top-full mt-5 w-72 sm:w-80 max-h-[70vh] overflow-y-auto rounded-xl bg-white p-4 shadow-2xl border border-zinc-100">
                <div className="flex items-center justify-between border-b border-zinc-200 pb-3">
                  <h3 className="text-lg font-bold text-zinc-800">Cart Items</h3>
                  <span className="text-sm font-semibold text-orange-500">{cartCount}</span>
                </div>

                {cartItems.length === 0 ? (
                  <p className="py-6 text-center text-sm text-zinc-500">Cart is empty</p>
                ) : (
                  <div className="mt-4 space-y-4">
                    {cartItems.map((item) => (
                      <div key={item.cartId} className="flex items-center gap-3">
                        <img src={item.image} alt={item.name} className="h-14 w-14 rounded-lg bg-zinc-100 object-contain" />

                        <div className="min-w-0 flex-1">
                          <h4 className="truncate text-sm font-semibold text-zinc-800">{item.name}</h4>
                          <p className="text-sm font-bold text-orange-500">${item.price.toFixed(2)}</p>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemoveFromCart(item.cartId)}
                          className="rounded-md bg-zinc-100 px-3 py-1 text-xs font-semibold text-zinc-700 hover:bg-orange-500 hover:text-white"
                        >
                          Remove
                        </button>
                      </div>
                    ))}

                    <div className="flex items-center justify-between border-t border-zinc-200 pt-3">
                      <span className="font-semibold text-zinc-800">Total</span>
                      <span className="font-bold text-orange-500">${totalPrice.toFixed(2)}</span>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
          <button type="button" className="text-zinc-800 text-3xl md:hidden" onClick={toggleMenu}>
            {showMenu ? <TbMenu3 /> : <TbMenu2 />}
          </button>
        </div>

        {/* mobile mein */}
        <ul
          className={`flex flex-col bg-orange-500/15 backdrop-blur-xl shadow-xl rounded-xl items-center gap-y-5 md:hidden absolute top-full mt-4 w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 transition-all duration-500 p-6 ${
            showMenu ? "left-1/2 opacity-100" : "-left-full opacity-0 pointer-events-none"
          }`}
        >
          <li>
            <a href="#home" onClick={closeMenu} className="font-semibold tracking-wider text-orange-500">
              Home
            </a>
          </li>
          <li>
            <a href="#about" onClick={closeMenu} className="font-semibold tracking-wider text-zinc-800 hover:text-orange-500">
              About Us
            </a>
          </li>
          <li>
            <a href="#process" onClick={closeMenu} className="font-semibold tracking-wider text-zinc-800 hover:text-orange-500">
              Process
            </a>
          </li>
          <li>
            <a href="#contact" onClick={closeMenu} className="font-semibold tracking-wider text-zinc-800 hover:text-orange-500">
              Contact
            </a>
          </li>

          <li className="flex items-center w-full p-1 pl-3 border-2 border-orange-500 rounded-full">
            <input
              type="text"
              name="mobile-search"
              id="mobile-search"
              placeholder="Search..."
              autoComplete="off"
              className="min-w-0 flex-1 h-10 px-3 bg-transparent focus:outline-none"
            />

            <button className="bg-gradient-to-r from-orange-400 to-orange-500 text-white w-10 h-10 flex shrink-0 justify-center items-center rounded-full text-xl">
              <IoSearch />
            </button>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
