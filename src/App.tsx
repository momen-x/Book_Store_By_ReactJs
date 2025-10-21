import ResponsiveAppBar from "./Components/Header/Header";
import { AlertShowHideProvider } from "./context/AlertContext";
import Footer from "./Components/fotter/Footer";
import { Route, Routes } from "react-router-dom";
import AboutUs from "./Pages/About/AboutUs";
import Authors from "./Pages/Authors/Authors";
import Contact from "./Pages/Contact/Contact";
import Books from "./Pages/Books/Books";
import Home from "./Pages/Home/Home";
import Register from "./Pages/Form/Register/Register";
import Login from "./Pages/Form/Login/Login";
import Book from "./Pages/Book/Book";
import Cart from "./Pages/Cart/Cart";
import { CartProvider } from "./context/QuantityContext";
import Author from "./Pages/Authors/Author/Author";

function App() {
  return (
    <AlertShowHideProvider>
      <CartProvider>
        <ResponsiveAppBar />
        <Routes>
          <Route path="/aboutus" element={<AboutUs />} />
          <Route path="/home" element={<Home />} />
          <Route path="/" element={<Home />} />
          <Route path="/authors" element={<Authors />} />
          <Route path="/author/:id" element={<Author />} />
          <Route path="/contactus" element={<Contact />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/books" element={<Books />} />
          <Route path="/book/:id" element={<Book />} />
          <Route path="/cart" element={<Cart />} />
        </Routes>
        <Footer />
      </CartProvider>
    </AlertShowHideProvider>
  );
}

export default App;
