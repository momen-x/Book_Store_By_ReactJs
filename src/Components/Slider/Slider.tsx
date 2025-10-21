import { useState, useEffect } from "react";
import "./Slider.css";
import book from "../../../public/Book.jpeg";
import book1 from "../../../public/Book1.jpeg";
import book2 from "../../../public/Book2.jpeg";

interface Slide {
  id: number;
  title: string;
  description: string;
  image: string;
  bgColor: string;
  bgColor2: string;
}

const Slider = () => {
  const slides: Slide[] = [
    {
      id: 1,
      title: "Book Store",
      description: "Interesting and enjoy and do your job",
      image: book,
      bgColor: "#4f46e5",
      bgColor2: "#f43f5e",
    },
    {
      id: 2,
      title: "Exciting part of life",
      description: "Live the moment",
      image: book1,
      bgColor: "#059669",
      bgColor2: "#f97316",
    },
    {
      id: 3,
      title: "Enjoy by our books",
      description: "This is the other world",
      image: book2,
      bgColor: "#dc2626",
      bgColor2: "#2563eb",
    },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className="slider-container">
      <div className="slider">
        <div
          className="slide-track"
          style={{
            transform: `translateX(-${currentSlide * 100}%)`,
            transition: "transform 0.5s ease-in-out",
          }}
        >
          {slides.map((slide) => (
            <div key={slide.id} className="slide">
              <div
                className="slide-content"
                style={{
                background: `linear-gradient(135deg, ${slide.bgColor} 0%, ${slide.bgColor2} 100%)`, 
                }}
              >
                <div className="slide-text">
                  <h2>{slide.title}</h2>
                  <p>{slide.description}</p>
                  <button className="cta-button">Explore Now</button>
                </div>
                <div className="slide-image">
                  <img src={slide.image} alt={slide.title} />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Arrows */}
        <button
          className="slider-arrow prev"
          onClick={prevSlide}
          aria-label="Previous slide"
        >
          ‹
        </button>
        <button
          className="slider-arrow next"
          onClick={nextSlide}
          aria-label="Next slide"
        >
          ›
        </button>
      </div>

      {/* Navigation Dots */}
      <div className="slider-nav">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`nav-dot ${index === currentSlide ? "active" : ""}`}
            style={{ width: "20px", height: "20px" }}
            onClick={() => goToSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
          >
            {index + 1}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Slider;
