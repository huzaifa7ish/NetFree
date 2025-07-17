import React,{useState,useEffect} from 'react'
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import api from "../../Axios/api"
import { Link } from 'react-router-dom';

export default function Body() {



  const [movies, setMovies] = useState([]);

  useEffect(() => {
    api.get('/movie/popular')
      .then(response => setMovies(response.data.results))
      .catch(err => console.error(err));
  }, []);



  const [topmovies, settopMovies] = useState([]);

  useEffect(() => {
       api.get('/discover/movie', {
      params: {
        sort_by: 'vote_average.desc',
        'vote_count.gte': 100,           // Avoids movies with only a few votes
        'primary_release_date.gte': '2023-01-01'
      }
    })
      .then(response => settopMovies(response.data.results))
      .catch(err => console.error(err));
  }, []);


  const [genre, setGenre] = useState([]);

  useEffect(() => {
    api.get('/genre/movie/list')
      .then(response => setGenre(response.data.genres))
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
      infinite: true,
      slidesToScroll: 5,
      autoplay: true,
      autoplaySpeed: 3000,
      arrows: false,
      slidesToShow, // Dynamic slidesToShow based on screen width
    };

  return (
    <div className='h-full w-full flex justify-center bg-gray-100'>{/*main div*/}

    
    {/*centerd white div*/}

      <div className='h-full w-[90%] bg-white shadow-lg flex justify-center'>

        {/*grid div*/}

        <div className='h-full w-full grid grid-cols-3'>

          {/*word search div*/}

            {/*items divs*/}

            <div className='h-full w-full px-4 col-span-3 md:col-span-2'>

              {/*items with slider div*/}
              <div className='h-auto w-full bg-white border-b md:border-r border-b-gray-200'>
                <h1 className='py-2 px-2 font-semibold text-xl'>Featured titles</h1>
                <Slider  {...settings}>
                {
                movies.map((movie) => (
                  <Link to={`/movie/${movie.id}`} key={movie.id}>
                  <div className='py-2 '>
                    <div className='mx-2 space-y-2'>
                <div key={movie.id} className=''>
                  <img 
                  src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                  alt="movie.title" 
                  className='h-[120px] w-[120px] sm:h-[300px] sm:w-[150px] md:h-[150px] md:w-[150px] lg:h-[200px] rounded-lg cursor-pointer object-fill'
                  />
                  </div>
                  <div>
                    <p className='text-md md:text-base cursor-pointer'>{movie.title}</p>
                  </div>
                  </div>
                  </div>
                  </Link>
                  ))
                  }
                  </Slider>
              </div>

              {/*items div*/}
              <div className='border-b md:border-r border-b-gray-200 md:border-r-gray-200'>
              <h1 className='pt-2 px-2 font-semibold text-xl'>Top Charts</h1>
              <div className='flex pt-4'>
                <div className='grid grid-cols-3 sm:grid-cols-4 md:grid-cols-4 lg:grid-cols-5 h-auto w-[100%]'>
                {
          topmovies.map((movie) => (
            <Link to={`/movie/${movie.id}`} key={movie.id}>
                  <div className='py-2 '>
                    <div className='mx-2 space-y-2'>
                <div key={movie.id} className=''>
                  <img 
                  src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                  alt="movie.title" 
                  className='h-[120px] w-[120px] sm:h-[300px] sm:w-[150px] md:h-[150px] md:w-[150px] lg:h-[200px] rounded-lg cursor-pointer object-fill'/>
                  </div>
                  <div>
                    <p className='text-md md:text-base cursor-pointer'>{movie.title}</p>
                  </div>
                  </div>
                  </div>
                  </Link>
                  ))
                  }
                </div>
              </div>
              </div>
            </div>

            {/*Geners div*/}

            <div className='h-[600px] w-full col-span-3 md:col-span-1 m-5'>
                <h1 className='py-2 px-2 font-semibold text-xl'>Geners</h1>
                <div className='h-[600px] mx-10'>
                <ul className='list-disc space-y-2'>
                  {genre.map((genre) =>(<li key={genre.id}><a href="/">{genre.name}</a></li>))}
                </ul>
                </div>
            </div>
        </div>
      </div>
    </div>
  )
}