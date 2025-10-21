import { IconButton } from "@mui/material";
import type { IBook } from "../../data/book";
import "./BookSlider.css";

import ProductionQuantityLimitsOutlinedIcon from "@mui/icons-material/ProductionQuantityLimitsOutlined";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import { useState } from "react";
import BookSliderInfo from "../Model/Model";
import { useCart } from "../../context/QuantityContext";
import { useAlertShowHide } from "../../context/AlertContext";

interface BookSliderProps {
  data: IBook[];
}

const fieldSX = {
  "&:hover": {
    backgroundColor: "#f0f9ff",
    borderColor: "#0288d1",
    transform: "translateY(-2px)",
    boxShadow: "0 4px 12px rgba(2, 136, 209, 0.15)",
    cursor: "pointer",
    color: "skyblue",
    "& .MuiTypography-root": {},
  },
};

const BookSlider = ({ data }: BookSliderProps) => {
  const {showAlert}=useAlertShowHide();
  const [openBookInfModel, setopenBookInfModel] = useState(false);
  const [book, setBook] = useState(data[0]);

  const { addItem } = useCart();

  const handleCloseBookInfoModel = () => {
    setopenBookInfModel(false);
  };

  const handleAddToCart = (item: IBook) => {
    // Create cart item directly when button is clicked
    addItem({
      id: item.id,
      bookId: item.id,
      title: item.title,
      author: item.author,
      price: item.price,
      image: item.image,
      quantity: 1,
    });
    showAlert(`${item.title} added to cart!`, "success");
  };

  return (
    <div className="slider-container">
      <BookSliderInfo
        book={book}
        open={openBookInfModel}
        handleClose={handleCloseBookInfoModel}
      />
      <div className="slider-wrapper">
        <div className="slider-track">
          {data.map((item) => (
            <div key={item.id} className="book-card">
              <div className="book-image-wrapper">
                <img
                  src={`../../../public/${item.image}`}
                  alt={item.title}
                  className="book-image"
                />
              </div>
              <div className="book-info">
                <h3 className="book-title">{item.title}</h3>
                <h4 className="book-author">{item.author}</h4>
                <p className="book-language">{item.language}</p>
                <div className="book-footer">
                  <span className="book-price">${item.price}</span>
                  <span className="book-rating">⭐ {item.rating}</span>
                </div>
                <div>
                  <p>({item.reviews} reviews)</p>
                </div>
              </div>
              <hr />
              <div
                style={{
                  height: "50px",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <IconButton
                  sx={fieldSX}
                  onClick={() => {
                    handleAddToCart(item);
                  }}
                >
                  <ProductionQuantityLimitsOutlinedIcon />
                </IconButton>
                <IconButton
                  sx={fieldSX}
                  onClick={() => {
                    setBook(item);
                    setopenBookInfModel(true);
                  }}
                >
                  <VisibilityOutlinedIcon />
                </IconButton>
              </div>
            </div>
          ))}
        </div>
      </div>
      <button
        className="slider-btn prev"
        onClick={(e) => {
          const track = e.currentTarget.parentElement?.querySelector(
            ".slider-track"
          ) as HTMLElement;
          if (track) track.scrollBy({ left: -300, behavior: "smooth" });
        }}
      >
        ❮
      </button>
      <button
        className="slider-btn next"
        onClick={(e) => {
          const track = e.currentTarget.parentElement?.querySelector(
            ".slider-track"
          ) as HTMLElement;
          if (track) track.scrollBy({ left: 300, behavior: "smooth" });
        }}
      >
        ❯
      </button>
    </div>
  );
};

export default BookSlider;
