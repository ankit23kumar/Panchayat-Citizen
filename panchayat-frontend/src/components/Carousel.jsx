import React, { useEffect, useRef, useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js'; // Ensure Bootstrap JS is loaded
import './Carousel.css';

function Carousel() {
  const [isPlaying, setIsPlaying] = useState(true); // State to toggle autoplay
  const carouselRef = useRef(null);

  useEffect(() => {
    const carouselElement = carouselRef.current;
    if (carouselElement) {
      if (isPlaying) {
        carouselElement.classList.add('slide');
        carouselElement.setAttribute('data-bs-ride', 'carousel');
      } else {
        carouselElement.removeAttribute('data-bs-ride');
      }
    }
  }, [isPlaying]);

  // Toggle autoplay function
  const toggleAutoplay = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <div ref={carouselRef} id="carouselExample" className="carousel slide" data-bs-ride="carousel" data-bs-interval="3000">
      <div className="carousel-inner">
        <div className="carousel-item active">
          <img src="/src/assets/slide3.jpg" className="d-block w-100" alt="Slide 1" />
        </div>
        <div className="carousel-item">
          <img src="/src/assets/slide1.jpg" className="d-block w-100" alt="Slide 2" />
        </div>
        <div className="carousel-item">
          <img src="/src/assets/slide2.jpg" className="d-block w-100" alt="Slide 3" />
        </div>
      </div>

      {/* Navigation Buttons */}
      <button className="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
        <span className="carousel-control-prev-icon"></span>
      </button>
      <button className="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
        <span className="carousel-control-next-icon"></span>
      </button>

      {/* Play/Pause Button
      <div className="text-center mt-3">
        <button className="btn btn-primary" onClick={toggleAutoplay}>
          {isPlaying ? 'Pause' : 'Play'}
        </button>
      </div> */}
    </div>
  );
}

export default Carousel;
