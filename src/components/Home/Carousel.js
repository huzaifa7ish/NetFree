import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useEffect, useState } from "react";
import api from "../../Axios/api"
import { Link } from 'react-router-dom';


export default function Carousel() {

     const [movies, setMovies] = useState([]);
  
    useEffect(() => {
      api.get('/movie/upcoming')
        .then(response => setMovies(response.data.results))
        .catch(err => console.error(err));
    }, []);
  

       const [slidesToShow, setSlidesToShow] = useState(1);
      
        useEffect(() => {
          const updateSlides = () => {
            if (window.innerWidth >= 1024) {
              setSlidesToShow(5);
            } else if (window.innerWidth > 768) {
              setSlidesToShow(4);
            } else {
              setSlidesToShow(3);
            }
          };

            updateSlides(); // Set initial state
      window.addEventListener("resize", updateSlides);
      return () => window.removeEventListener("resize", updateSlides);
    }, []);

  const settings = {
    dots: true,
    fade: true,
    infinite: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    slidesToShow,
  };

  return (
    
    <div className='w-full overflow-hidden pb-10 bg-gray-100'>
        <Slider  {...settings}>
      {
        movies.map((movie) => (
          <Link to={`/movie/${movie.id}`} key={movie.id}>
          <div key={movie.id} className="relative">
            <img src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`}
                  alt="movie.title" className='h-[600px] w-full object-cover'/>
                   <div className="absolute inset-0 flex items-end justify-center pb-12">
                    <div className="flex justify-center items-center h-20 w-[400px] bg-gray-200 bg-opacity-50">
                      <p className="text-black text-4xl">{movie.title}</p>
                    </div>
                    </div>
          </div>
          </Link>
        ))
      }
      </Slider>
    </div>
  )
}
