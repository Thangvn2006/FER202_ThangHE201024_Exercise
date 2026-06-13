import { useState, useContext, createContext } from "react";
import {
  FaSun, FaMoon, FaUtensils, FaShoppingCart, FaTrash, FaPlus,
  FaTimes, FaFire, FaStar, FaLeaf, FaTag, FaCartPlus
} from "react-icons/fa";

const themes = {
  light: { foreground: "#000000", background: "#eeeeee" },
  dark:  { foreground: "#ffffff", background: "#61dafb" },
};

const ThemeContext = createContext();

function ThemeProvider({ children }) {
  const [mode, setMode] = useState("light");
  const toggle = () => setMode(m => (m === "light" ? "dark" : "light"));
  return (
    <ThemeContext.Provider value={{ theme: themes[mode], mode, toggle }}>
      {children}
    </ThemeContext.Provider>
  );
}

function useTheme() {
  return useContext(ThemeContext);
}

function ThemeDemo() {
  const { theme, mode, toggle } = useTheme();
  return (
    <div
      className="p-4 rounded d-flex flex-column align-items-center gap-3"
      style={{ background: theme.background, color: theme.foreground, transition: "all 0.3s" }}
    >
      <div className="d-flex align-items-center gap-2">
        {mode === "light" ? <FaSun size={20} /> : <FaMoon size={20} />}
        <span className="fw-semibold">Current theme: <span className="text-uppercase">{mode}</span></span>
      </div>
      <button
        className="btn fw-bold px-4 d-flex align-items-center gap-2"
        style={{ background: theme.foreground, color: theme.background, border: "none", transition: "all 0.3s" }}
        onClick={toggle}
      >
        {mode === "light" ? <FaMoon /> : <FaSun />}
        Switch to {mode === "light" ? "Dark" : "Light"} Theme
      </button>
    </div>
  );
}

function Ex01() {
  return (
    <div className="card mb-4">
      <div className="card-header d-flex align-items-center gap-2">
        <span className="badge bg-primary">Ex 01</span>
        <strong>Theme Context</strong>
      </div>
      <div className="card-body">
        <ThemeProvider>
          <ThemeDemo />
        </ThemeProvider>
      </div>
    </div>
  );
}

const dishes = [
  {
    id: 0,
    name: "Uthappizza",
    category: "mains",
    label: "Hot",
    price: 4.99,
    description: "A unique combination of Indian Uthappam and Italian pizza, topped with olives, cherry tomatoes, Vidalia onion, Guntur chillies and Buffalo Paneer.",
  },
  {
    id: 1,
    name: "Zucchipakoda",
    category: "appetizer",
    label: "",
    price: 1.99,
    description: "Deep fried Zucchini coated with mildly spiced Chickpea flour batter accompanied with a sweet-tangy tamarind sauce.",
  },
  {
    id: 2,
    name: "Vadonut",
    category: "appetizer",
    label: "New",
    price: 1.99,
    description: "A quintessential ConFusion experience, is it a vada or is it a donut?",
  },
  {
    id: 3,
    name: "ElaiCheese Cake",
    category: "dessert",
    label: "",
    price: 2.99,
    description: "A delectable, semi-sweet New York Style Cheese Cake, with Graham cracker crust and spiced with Indian cardamoms.",
  },
];

const CartContext = createContext();

function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (dish) => {
    setCartItems(prev => {
      const existing = prev.find(i => i.id === dish.id);
      if (existing) return prev.map(i => i.id === dish.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...dish, qty: 1 }];
    });
  };

  const removeFromCart = (id) => setCartItems(prev => prev.filter(i => i.id !== id));
  const clearCart = () => setCartItems([]);

  const totalCount = cartItems.reduce((sum, i) => sum + i.qty, 0);
  const totalValue = cartItems.reduce((sum, i) => sum + i.price * i.qty, 0);

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, clearCart, totalCount, totalValue }}>
      {children}
    </CartContext.Provider>
  );
}

function useCart() {
  return useContext(CartContext);
}

function CartNavbar() {
  const { totalCount, totalValue } = useCart();
  return (
    <nav className="navbar navbar-dark bg-dark rounded mb-3 px-3 py-2 d-flex justify-content-between align-items-center">
      <span className="navbar-brand mb-0 fw-bold d-flex align-items-center gap-2">
        <FaUtensils /> ConFusion Restaurant
      </span>
      <div className="d-flex align-items-center gap-2">
        <span className="text-light small">${totalValue.toFixed(2)}</span>
        <span className="badge bg-warning text-dark position-relative d-flex align-items-center gap-1 px-3 py-2">
          <FaShoppingCart />
          Cart
          {totalCount > 0 && (
            <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
              {totalCount}
            </span>
          )}
        </span>
      </div>
    </nav>
  );
}

function DishesList() {
  const { addToCart, cartItems } = useCart();
  const getQty = (id) => cartItems.find(i => i.id === id)?.qty ?? 0;

  return (
    <div>
      <h6 className="fw-bold mb-3 d-flex align-items-center gap-2">
        <FaLeaf className="text-success" /> Menu
      </h6>
      <div className="row g-3">
        {dishes.map(dish => (
          <div key={dish.id} className="col-12 col-md-6">
            <div className="card h-100 shadow-sm">
              <div className="card-body">
                <div className="d-flex align-items-start gap-2 mb-2">
                  <span style={{ fontSize: "2rem" }}>{dish.emoji}</span>
                  <div>
                    <h6 className="mb-0 fw-bold">{dish.name}</h6>
                    <span className="text-muted small text-capitalize">{dish.category}</span>
                    {dish.label && (
                      <span className={`badge ms-1 d-inline-flex align-items-center gap-1 ${dish.label === "Hot" ? "bg-danger" : "bg-success"}`}>
                        {dish.label === "Hot" ? <FaFire size={10} /> : <FaStar size={10} />}
                        {dish.label}
                      </span>
                    )}
                  </div>
                </div>
                <p className="small text-muted mb-3">{dish.description}</p>
                <div className="d-flex justify-content-between align-items-center">
                  <span className="fw-bold text-success d-flex align-items-center gap-1">
                    <FaTag size={12} /> ${dish.price.toFixed(2)}
                  </span>
                  <div className="d-flex align-items-center gap-2">
                    {getQty(dish.id) > 0 && (
                      <span className="badge bg-primary d-flex align-items-center gap-1">
                        <FaShoppingCart size={10} /> {getQty(dish.id)}
                      </span>
                    )}
                    <button
                      className="btn btn-sm btn-outline-primary d-flex align-items-center gap-1"
                      onClick={() => addToCart(dish)}
                    >
                      <FaCartPlus size={13} /> Add
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Cart() {
  const { cartItems, removeFromCart, clearCart, totalCount, totalValue } = useCart();

  if (cartItems.length === 0) {
    return (
      <div>
        <h6 className="fw-bold mb-3 d-flex align-items-center gap-2">
          <FaShoppingCart /> Cart
        </h6>
        <div className="text-center text-muted py-4 border rounded bg-light">
          <FaShoppingCart size={32} className="mb-2 text-secondary" />
          <p className="mb-0 small">Your cart is empty</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h6 className="fw-bold mb-0 d-flex align-items-center gap-2">
          <FaShoppingCart /> Cart
          <span className="badge bg-primary">{totalCount}</span>
        </h6>
        <button className="btn btn-sm btn-outline-danger d-flex align-items-center gap-1" onClick={clearCart}>
          <FaTrash size={12} /> Clear
        </button>
      </div>
      <ul className="list-group mb-3">
        {cartItems.map(item => (
          <li key={item.id} className="list-group-item d-flex justify-content-between align-items-center">
            <div className="d-flex align-items-center gap-2">
              <span>{item.emoji}</span>
              <div>
                <span className="fw-medium d-block">{item.name}</span>
                <span className="text-muted small">
                  <FaPlus size={9} className="me-1" />x{item.qty}
                </span>
              </div>
            </div>
            <div className="d-flex align-items-center gap-2">
              <span className="fw-bold text-success">${(item.price * item.qty).toFixed(2)}</span>
              <button
                className="btn btn-sm btn-outline-danger d-flex align-items-center"
                onClick={() => removeFromCart(item.id)}
              >
                <FaTimes size={12} />
              </button>
            </div>
          </li>
        ))}
      </ul>
      <div className="card bg-light">
        <div className="card-body py-2 px-3 d-flex justify-content-between align-items-center">
          <span className="fw-bold">Total</span>
          <span className="fw-bold text-success fs-5">${totalValue.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
}

function Ex02_03() {
  return (
    <div className="card mb-4">
      <div className="card-header d-flex align-items-center gap-2">
        <span className="badge bg-primary">Ex 02 & 03</span>
        <strong>Cart Application + Real-time Updates</strong>
      </div>
      <div className="card-body">
        <CartProvider>
          <CartNavbar />
          <div className="row g-4">
            <div className="col-12 col-lg-7">
              <DishesList />
            </div>
            <div className="col-12 col-lg-5">
              <Cart />
            </div>
          </div>
        </CartProvider>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <>
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" />
      <div className="container py-5" style={{ maxWidth: "900px" }}>
        <p className="text-primary fw-semibold text-uppercase small mb-1" style={{ letterSpacing: "0.1em" }}>
          Exercise 14
        </p>
        <h1 className="fw-bold mb-1">React useContext Hook</h1>
        <p className="text-muted mb-5">3 exercises — sharing state across components without prop drilling.</p>
        <Ex01 />
        <Ex02_03 />
      </div>
    </>
  );
}
